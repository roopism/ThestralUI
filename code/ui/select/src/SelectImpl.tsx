import {
  inner,
  offset,
  shift,
  useFloatingRaw as useFloatingDom,
  useInteractions,
  useListNavigation,
  useTypeahead,
  type FloatingInteractionContext,
  type Middleware,
  type SideObject,
} from '@thestralui/floating'
import { useIsomorphicLayoutEffect } from '@thestralui/constants'
import {
  createChangeEventDetails,
  Text,
  useEvent,
  useIsTouchDevice,
} from '@thestralui/core'
import { composeEventHandlers } from '@thestralui/helpers'
import * as React from 'react'
import { SCROLL_ARROW_THRESHOLD } from './constants'
import { activeChangeDetails } from './selectionController'
import {
  SelectItemParentProvider,
  SelectProvider,
  useSelectContext,
  useSelectItemParentContext,
} from './context'
import type { SelectImplProps, SelectOpenChangeDetails } from './types'

const matchTriggerWidth: Middleware = {
  name: 'matchTriggerWidth',
  async fn({ rects, elements, platform }) {
    // The list overhangs the trigger by 4px per side, within the viewport.
    elements.floating.style.minWidth = `min(100%, ${rects.reference.width + 8}px)`
    const next = await platform.getDimensions(elements.floating)
    return next.width !== rects.floating.width || next.height !== rects.floating.height
      ? { reset: { rects: true } }
      : {}
  },
}

export const SelectInlineImpl = (
  props: Pick<SelectImplProps, 'scope' | 'open' | 'listContentRef' | 'children'>
) => {
  const { scope, children, open = false, listContentRef } = props

  const selectContext = useSelectContext(scope)
  const selectItemParentContext = useSelectItemParentContext(scope)
  const { setActiveIndex, selectedIndex, activeIndexRef } = selectContext

  const { requestOpenChange, registry, lastPointerRef, activeIndexSubscribe } =
    selectItemParentContext

  const touch = useIsTouchDevice()

  const listItemsRef = selectItemParentContext.listRef!
  const overflowRef = React.useRef<null | SideObject>(null)
  const upArrowRef = React.useRef<HTMLDivElement | null>(null)
  const downArrowRef = React.useRef<HTMLDivElement | null>(null)
  const allowSelectRef = React.useRef(false)
  const allowMouseUpRef = React.useRef(true)
  const selectTimeoutRef = React.useRef<any>(null)
  const latestKeyboardEventRef = React.useRef<Event | undefined>(undefined)
  const isMouseOutside = React.useRef(false)

  const [controlledScrolling, setControlledScrolling] = React.useState(false)
  const [fallback, setFallback] = React.useState(false)

  // close when mouseup outside select
  useIsomorphicLayoutEffect(() => {
    if (process.env.THESTRALUI_TARGET !== 'web' || !open) return
    const mouseUp = (e: MouseEvent) => {
      if (isMouseOutside.current) {
        requestOpenChange(
          false,
          createChangeEventDetails('outside-press', e) as SelectOpenChangeDetails
        )
      }
    }
    document.addEventListener('mouseup', mouseUp)
    return () => {
      document.removeEventListener('mouseup', mouseUp)
    }
  }, [open, requestOpenChange])

  const {
    x,
    y,
    strategy,
    refs,
    update,
    placement: computedPlacement,
  } = useFloatingDom({
    open,
    placement: 'bottom-start',
    // The removed alternate stack was the logic from floating-ui,
    // but it causes issues (open, drag select, close, then re-open its not positioned "over")
    // https://github.com/floating-ui/floating-ui/blob/master/packages/react/test/visual/components/MacSelect.tsx
    middleware: [
      matchTriggerWidth,
      inner({
        listRef: listItemsRef,
        overflowRef,
        index: selectedIndex,
        onFallbackChange: setFallback,
        // arrows sit outside the scrollport, with room reserved at both screen edges
        get padding() {
          return (
            10 +
            Math.max(
              upArrowRef.current?.offsetHeight ?? 0,
              downArrowRef.current?.offsetHeight ?? 0
            )
          )
        },
        minItemsVisible: touch ? 10 : 4,
        referenceOverflowThreshold: 20,
      }),
      offset({ crossAxis: -4 }),
      shift(),
    ],
  } as any)

  // the arrows are booleans that flip at a threshold, never the scroll offset
  // itself, so a scroll event costs no render unless an arrow appears or goes
  const [canScrollUp, setCanScrollUp] = React.useState(false)
  const [canScrollDown, setCanScrollDown] = React.useState(false)
  const updateScrollArrows = React.useCallback(() => {
    const el = refs.floating.current
    if (!el) return
    setCanScrollUp(el.scrollTop > SCROLL_ARROW_THRESHOLD)
    setCanScrollDown(
      el.scrollTop < el.scrollHeight - el.clientHeight - SCROLL_ARROW_THRESHOLD
    )
  }, [refs])

  // the list is placed once per open, not kept in sync: the inner middleware
  // scrolls the list to align the selected item, so recomputing on a page
  // scroll would yank the list out from under the user's own scroll. the list
  // is absolutely positioned, so it rides along with page scroll on its own.
  useIsomorphicLayoutEffect(() => {
    if (!open) return
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update, open])

  const navigate = useEvent(
    (index: number | null, reason: 'keyboard' | 'list-navigation') => {
      if (index !== null) {
        setActiveIndex(
          index,
          activeChangeDetails(reason, index, latestKeyboardEventRef.current)
        )
      }
    }
  )

  // the interaction context for the floating hooks. every hook memoizes its
  // props on this object, and those props sit in the item context, so a new
  // identity here re-renders every item
  const dataRef = React.useRef<{
    openEvent?: Event
    placement?: string
    typing?: boolean
  }>({})
  dataRef.current.placement = computedPlacement
  const onOpenChange = useEvent(
    (nextOpen: boolean, event?: Event | React.MouseEvent, reason?: string) => {
      requestOpenChange(
        nextOpen,
        createChangeEventDetails(
          reason === 'list-navigation' ? 'keyboard' : 'trigger-press',
          event,
          refs.reference.current
        ) as SelectOpenChangeDetails
      )
    }
  )
  const referenceElement = refs.reference.current as Element | null
  const floatingElement = refs.floating.current
  const interactionContext: FloatingInteractionContext = React.useMemo(
    () => ({
      open,
      onOpenChange,
      refs: {
        reference: refs.reference as any,
        floating: refs.floating,
        domReference: refs.reference as any,
      },
      elements: {
        reference: referenceElement,
        floating: floatingElement,
        domReference: referenceElement,
      },
      dataRef,
    }),
    [open, onOpenChange, refs, referenceElement, floatingElement]
  )

  // Mouse selection starts on down so the user can drag to an option. A
  // keyboard or assistive click has no pointer sequence and toggles on click.
  const pointerDown = React.useRef(false)
  const triggerPress = React.useMemo(() => {
    const toggle = (event: React.MouseEvent) =>
      onOpenChange(!open, event.nativeEvent || event, 'click')
    return {
      reference: {
        onPointerDown(event: React.PointerEvent) {
          pointerDown.current = !!event.pointerType
        },
        onMouseDown(event: React.MouseEvent) {
          if (event.button !== 0) return
          if (!open) event.preventDefault()
          toggle(event)
        },
        onClick(event: React.MouseEvent) {
          if (!pointerDown.current) toggle(event)
          pointerDown.current = false
        },
        onKeyDown() {
          pointerDown.current = false
        },
      },
    }
  }, [open, onOpenChange])

  const interactions = useInteractions([
    triggerPress,
    // useDismiss removed - already handled by Dismissable in SelectContent
    useListNavigation(interactionContext, {
      listRef: listItemsRef,
      // items focus themselves from the active-index emitter, and the hook's
      // own index syncs from item focus, so it never needs the value
      activeIndex: null,
      selectedIndex,
      onNavigate: (index) => navigate(index, 'list-navigation'),
      disabledIndices: registry.getDisabledIndices(),
      scrollItemIntoView: false,
      // items own hover: the hook's leave handler would focus the viewport when
      // a scroll moves the list under a still pointer, losing the keyboard position
      focusItemOnHover: false,
    }),
    useTypeahead(interactionContext, {
      listRef: listContentRef,
      onMatch: (index) => {
        if (open) navigate(index, 'keyboard')
      },
      selectedIndex,
      activeIndex: null,
    }),
  ])

  // the trigger and viewport getters. items get getItemProps alone, which is
  // stable once the list mounts, so the floating element mounting (a new
  // identity here) never re-renders the list
  const interactionsContext = React.useMemo(() => {
    return {
      getReferenceProps(props: Record<string, any> = {}) {
        return interactions.getReferenceProps({
          ...props,
          // the press that opens is the pointer's last real position: WebKit
          // replays a mousemove there whenever the list scrolls under it (say a
          // keyboard move scrolling the next item into view), and that replay
          // must not read as a hover
          onMouseDown: composeEventHandlers(props.onMouseDown, (event: any) => {
            const last = lastPointerRef.current
            last.x = event.clientX
            last.y = event.clientY
          }),
          onKeyDown: composeEventHandlers(props.onKeyDown, (event: any) => {
            const nativeEvent = event.nativeEvent || event
            latestKeyboardEventRef.current = nativeEvent
            if (
              event.key === 'Enter' ||
              event.code === 'Space' ||
              (event.key === ' ' && !dataRef.current.typing)
            ) {
              event.preventDefault()
              onOpenChange(true, nativeEvent, 'list-navigation')
            }
          }),
        })
      },
      getFloatingProps(props?: Parameters<typeof interactions.getFloatingProps>[0]) {
        const onPointerInside = () => {
          isMouseOutside.current = false
          setControlledScrolling(false)
        }
        return interactions.getFloatingProps({
          ref: refs.floating,
          ...props,
          onPointerEnter: onPointerInside,
          onPointerLeave() {
            isMouseOutside.current = true
          },
          onPointerMove: onPointerInside,
          onKeyDown(event) {
            latestKeyboardEventRef.current = event.nativeEvent || event
            setControlledScrolling(true)
          },
          onContextMenu(e) {
            e.preventDefault()
          },
          onScroll: updateScrollArrows,
        })
      },
    }
  }, [
    refs,
    interactions,
    onOpenChange,
    updateScrollArrows,
    lastPointerRef,
    dataRef,
    setControlledScrolling,
  ])

  const floatingPosition = React.useMemo(
    () => ({ position: strategy, top: y ?? '', left: x ?? '' }),
    [strategy, x, y]
  )

  // effects

  useIsomorphicLayoutEffect(() => {
    if (open) {
      allowMouseUpRef.current = false

      selectTimeoutRef.current = setTimeout(() => {
        allowSelectRef.current = true
        allowMouseUpRef.current = true
      }, 300)

      return () => {
        clearTimeout(selectTimeoutRef.current)
      }
    }
    allowSelectRef.current = false
    allowMouseUpRef.current = true
    isMouseOutside.current = false
    setCanScrollUp(false)
    setCanScrollDown(false)
    setFallback(false)
    setControlledScrolling(false)
  }, [open])

  // scroll activeIndex into view during keyboard nav
  React.useEffect(() => {
    if (!open) return

    const scrollActiveIntoView = (index: number | null) => {
      if (controlledScrolling && index != null) {
        listItemsRef.current[index]?.scrollIntoView({ block: 'nearest' })
      }
      updateScrollArrows()
    }

    scrollActiveIntoView(activeIndexRef.current)

    return activeIndexSubscribe(scrollActiveIntoView)
  }, [
    open,
    controlledScrolling,
    activeIndexRef,
    activeIndexSubscribe,
    listItemsRef,
    updateScrollArrows,
  ])

  React.useEffect(() => {
    if (open && fallback) {
      if (selectedIndex != null) {
        listItemsRef.current[selectedIndex]?.scrollIntoView({ block: 'nearest' })
      }
    }
  }, [open, fallback, selectedIndex])

  useIsomorphicLayoutEffect(() => {
    if (refs.floating.current && fallback) {
      refs.floating.current.style.maxHeight = ''
    }
  }, [refs, fallback])

  // build a minimal floating context for SelectViewport/SelectScrollButton
  const floatingContext = React.useMemo(
    () => ({
      refs,
      dataRef,
    }),
    [refs]
  )

  return (
    <SelectProvider
      scope={scope}
      {...(selectContext as Required<typeof selectContext>)}
      updateScrollArrows={updateScrollArrows}
      fallback={fallback}
      floatingContext={floatingContext as any}
      interactions={interactionsContext}
      floatingPosition={floatingPosition}
      canScrollDown={open && canScrollDown}
      canScrollUp={open && canScrollUp}
      controlledScrolling={controlledScrolling}
      blockSelection={false}
      upArrowRef={upArrowRef}
      downArrowRef={downArrowRef}
      update={update}
    >
      <SelectItemParentProvider
        scope={scope}
        {...selectItemParentContext}
        allowMouseUpRef={allowMouseUpRef}
        allowSelectRef={allowSelectRef}
        dataRef={dataRef as any}
        getItemProps={interactions.getItemProps}
        listRef={listItemsRef}
        selectTimeoutRef={selectTimeoutRef}
      >
        {children}
      </SelectItemParentProvider>
    </SelectProvider>
  )
}

export function NativeSelectValue() {
  const ref = React.useRef<React.ComponentRef<typeof Text>>(null)
  useIsomorphicLayoutEffect(() => {
    const text = ref.current as HTMLSpanElement | null
    if (!text) return
    const field = text.previousElementSibling as HTMLSelectElement
    const style = getComputedStyle(field)
    if (field.size > 1 || style.whiteSpace !== 'nowrap') return

    // The collapsed field keeps its native chrome and input. The picker draws
    // its options separately, so indenting the single displayed value leaves
    // their labels visible while the adjacent text supplies the wrapping lines.
    const { textIndent } = field.style
    text.style.textIndent = style.textIndent
    field.style.textIndent = '100%'
    text.style.display = 'block'
    const update = () => {
      for (const property of [
        'font',
        'color',
        'direction',
        'letterSpacing',
        'textAlign',
        'textTransform',
        'padding',
        'borderWidth',
      ] as const) {
        text.style[property] = style[property]
      }
      text.style.lineHeight =
        style.lineHeight === 'normal' ? 'normal' : `max(1em, ${style.lineHeight})`
      text.textContent = field.selectedOptions[0]?.label ?? ''
    }
    const sizes = new ResizeObserver(update)
    sizes.observe(field)
    const options = new MutationObserver(update)
    options.observe(field, {
      attributes: true,
      childList: true,
      characterData: true,
      subtree: true,
    })
    const controller = new AbortController()
    const { signal } = controller
    field.addEventListener('input', update, { signal })
    field.form?.addEventListener('reset', () => queueMicrotask(update), { signal })
    update()
    return () => {
      controller.abort()
      sizes.disconnect()
      options.disconnect()
      field.style.textIndent = textIndent
    }
  }, [])

  return (
    <Text
      aria-hidden
      display="none"
      gridColumn="1"
      gridRow="1"
      contain="inline-size"
      pointerEvents="none"
      whiteSpace="break-spaces"
      overflowWrap="anywhere"
      borderColor="transparent"
      borderStyle="solid"
      ref={ref}
    />
  )
}
