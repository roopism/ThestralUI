import type { ScrollViewRef } from '@thestralui/scroll-view'
import { useEffect, useRef } from 'react'
import type { ScrollBridge } from './types'

type GestureOwner = 'none' | 'pan' | 'scroll'

interface GestureState {
  lastY: number
  owner: GestureOwner
  hadPanOwner: boolean
  panDragOffset: number
  dys: number[]
}

interface UseSheetScrollViewGesturesProps {
  scrollRef: React.RefObject<ScrollViewRef | null>
  scrollBridge: ScrollBridge
  hasScrollableContent: boolean
  scrollEnabled: boolean
  setScrollEnabled: (enabled: boolean, lockTo?: number) => void
  onManualScroll?: (node: HTMLElement, y: number) => void
}

function initialGesture(lastY: number): GestureState {
  return { lastY, owner: 'none', hadPanOwner: false, panDragOffset: 0, dys: [] }
}

export function useSheetScrollViewGestures({
  scrollRef,
  scrollBridge,
  hasScrollableContent,
  onManualScroll,
}: UseSheetScrollViewGesturesProps) {
  const state = useRef(initialGesture(0))
  const onManualScrollRef = useRef(onManualScroll)

  useEffect(() => {
    onManualScrollRef.current = onManualScroll
  }, [onManualScroll])

  useEffect(() => {
    const node = scrollRef.current?.getScrollableNode() as HTMLElement | undefined

    if (!node) return
    const controller = new AbortController()
    const passive = { signal: controller.signal, passive: true }

    node.style.overscrollBehavior = 'contain'

    // track original overflow to restore later
    let originalOverflow = ''

    const disableScroll = () => {
      if (node.style.overflowY !== 'hidden') {
        originalOverflow = node.style.overflowY
        node.style.overflowY = 'hidden'
      }
    }

    const enableScroll = () => {
      node.style.overflowY = originalOverflow
    }

    const setScrollTop = (nextScrollY: number) => {
      if (node.scrollTop === nextScrollY) return

      node.scrollTop = nextScrollY
      onManualScrollRef.current?.(node, nextScrollY)
    }

    const handleTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0]
      if (!touch) return

      state.current = initialGesture(touch.pageY)
      scrollBridge.scrollStartY = touch.pageY
      // claim this touch for the scroll-view gesture hook so the PanResponder
      // (which also negotiates this touch via RNW's responder system) defers
      // and doesn't double-drive the sheet position. cleared on touchend.
      scrollBridge.scrollNodeTouched = true
    }

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0]
      if (!touch) return

      const { current: s } = state
      const pageY = touch.pageY
      const dy = pageY - s.lastY
      s.lastY = pageY

      if (dy === 0) return

      const isDraggingDown = dy > 0
      const currentScrollY = node.scrollTop
      const isPaneAtTop =
        scrollBridge.isAtTop ?? scrollBridge.paneY <= scrollBridge.paneMinY + 5

      scrollBridge.y = currentScrollY

      const newOwner: GestureOwner =
        !isPaneAtTop || (currentScrollY <= 0 && isDraggingDown) ? 'pan' : 'scroll'

      // handle transitions
      if (newOwner !== s.owner) {
        if (newOwner === 'pan') {
          s.hadPanOwner = true
          s.panDragOffset = 0
          s.dys = []
          // re-baseline the pan origin to the sheet's CURRENT position so the
          // offset (reset to 0 here) maps to where it actually is — required for
          // a correct scroll→pan handoff now that the PanResponder defers to us.
          scrollBridge.startPanDrag?.()
          scrollBridge.setParentDragging(true)
          disableScroll()
        } else {
          scrollBridge.setParentDragging(false)
          scrollBridge.scrollLock = false
          if (s.hadPanOwner) {
            disableScroll()
          } else {
            enableScroll()
          }
        }
        s.owner = newOwner
      }

      if (s.owner === 'pan') {
        if (e.cancelable) e.preventDefault()

        s.panDragOffset += dy
        scrollBridge.drag(s.panDragOffset)

        s.dys.push(dy)
        if (s.dys.length > 10) s.dys.shift()
      } else if (!e.isTrusted || s.hadPanOwner) {
        // synthetic events don't trigger native overflow scroll, so tests need us
        // to move scrollTop directly. real mixed gestures need the same direct
        // path after pan ownership: ios safari may not resume native scrolling
        // mid-touch after an earlier prevented touchmove. pure real scrolls still
        // use native scrolling; mixed pan↔scroll gestures keep overflow hidden
        // and are driven here until touchend.
        if (e.cancelable) e.preventDefault()
        const scrollDelta = -dy
        const maxScrollY = node.scrollHeight - node.clientHeight
        const newScrollY = Math.max(0, Math.min(maxScrollY, currentScrollY + scrollDelta))
        if (newScrollY !== currentScrollY) {
          setScrollTop(newScrollY)
          scrollBridge.y = newScrollY
          if (newScrollY > 0) scrollBridge.scrollStartY = -1
        }
      }
    }

    const handleTouchEnd = () => {
      const { current: s } = state

      if (s.owner === 'pan') {
        scrollBridge.setParentDragging(false)

        let vy = 0
        if (s.dys.length) {
          const dist = s.dys.reduce((a, b) => a + b, 0)
          vy = (dist / s.dys.length) * 0.04
        }

        scrollBridge.release({ dragAt: s.panDragOffset, vy })
      } else if (s.owner === 'scroll') {
        // gesture ended while scrolling. a pan→scroll handoff only happens once
        // the pane reached the top, so commit the top snap (index 0) and clear
        // the dragging state HERE, on touchend — never mid-gesture (that would
        // fight the live gesture). this replaces the PanResponder's release,
        // which used to fire on touchend before it deferred to this hook.
        scrollBridge.snapToPosition?.(0)
      }

      enableScroll()
      state.current = initialGesture(s.lastY)
      scrollBridge.scrollNodeTouched = false
    }

    node.addEventListener('touchstart', handleTouchStart, passive)
    node.addEventListener('touchmove', handleTouchMove, {
      signal: controller.signal,
      passive: false,
    })
    node.addEventListener('touchend', handleTouchEnd, passive)
    node.addEventListener('touchcancel', handleTouchEnd, passive)

    return () => {
      enableScroll()
      controller.abort()
    }
  }, [scrollRef, scrollBridge, hasScrollableContent])

  return {}
}
