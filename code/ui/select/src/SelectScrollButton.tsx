import { createStyledHOC, styled, View } from '@thestralui/core'
import { autoUpdate, useFloatingRaw as useFloating } from '@thestralui/floating'
import { useComposedRefs } from '@thestralui/compose-refs'
import type { ThestralUIElement } from '@thestralui/core'
import { composeEventHandlers } from '@thestralui/helpers'
import * as React from 'react'

import { useSelectContext } from './context'
import type {
  SelectScopedProps,
  SelectScrollButtonImplProps,
  SelectScrollButtonProps,
  SelectScrollButtonExtraProps,
  SelectScrollButtonImplExtraProps,
} from './types'

export const SelectScrollButtonFrame = styled(View, {
  displayName: 'SelectScrollButton',
})

function createScrollButton(dir: 'up' | 'down', displayName: string) {
  const Button = createStyledHOC(
    SelectScrollButtonFrame,
    (propsIn: SelectScrollButtonExtraProps, forwardedRef) => {
      const props: SelectScopedProps<SelectScrollButtonProps> = propsIn
      return (
        <SelectScrollButtonImpl
          partClassName={`is_${displayName}`}
          {...props}
          dir={dir}
          ref={forwardedRef}
        />
      )
    }
  )
  Button.displayName = displayName
  return Button
}

export const SelectScrollUpButton = createScrollButton('up', 'SelectScrollUpButton')
export const SelectScrollDownButton = createScrollButton('down', 'SelectScrollDownButton')

const SelectScrollButtonImpl = React.memo(
  createStyledHOC(
    SelectScrollButtonFrame,
    (propsIn: SelectScrollButtonImplExtraProps, forwardedRef) => {
      const props: SelectScrollButtonImplProps = propsIn
      const {
        scope,
        dir,
        partClassName,
        className,
        onPointerEnter,
        onPointerLeave,
        ...frameProps
      } = props
      const context = useSelectContext(scope)
      const scrollUp = dir === 'up'
      const floatingRef = context.floatingContext?.refs.floating

      const isVisible = scrollUp ? context.canScrollUp : context.canScrollDown
      const frameRef = React.useRef<any>(null)
      const arrowRef = scrollUp ? context.upArrowRef : context.downArrowRef

      const { x, y, refs, strategy } = useFloating({
        open: context.open && isVisible,
        strategy: 'fixed',
        elements: {
          reference: floatingRef?.current,
        },
        placement: scrollUp ? 'top' : 'bottom',
        whileElementsMounted: autoUpdate,
      })

      const setFloatingRef = React.useCallback(
        (node: ThestralUIElement | null) => {
          refs.setFloating(node as HTMLElement | null)
          if (arrowRef) arrowRef.current = node as HTMLDivElement | null
        },
        [refs.setFloating, arrowRef]
      )
      const composedRef = useComposedRefs(forwardedRef, setFloatingRef)

      const stopScroll = () => cancelAnimationFrame(frameRef.current)
      React.useEffect(() => stopScroll, [isVisible])

      return (
        <SelectScrollButtonFrame
          ref={composedRef}
          className={`${partClassName} ${className || ''}`.trim()}
          aria-hidden
          {...frameProps}
          // keep hidden buttons measurable so placement reserves their actual height
          visibility={isVisible ? 'visible' : 'hidden'}
          pointerEvents={isVisible ? 'auto' : 'none'}
          zIndex={1000}
          position={strategy}
          left={x || 0}
          top={y || 0}
          width={`calc(${(floatingRef?.current?.offsetWidth ?? 0) - 2}px)`}
          onPointerEnter={composeEventHandlers(onPointerEnter as any, () => {
            let prevNow = Date.now()

            function frame() {
              const element = floatingRef?.current
              if (element) {
                const currentNow = Date.now()
                const pixelsToScroll = (currentNow - prevNow) / 2
                prevNow = currentNow

                const remainingPixels = scrollUp
                  ? element.scrollTop
                  : element.scrollHeight - element.clientHeight - element.scrollTop
                const distance = Math.min(pixelsToScroll, remainingPixels)

                // the viewport's own scroll handler flips the arrows
                element.scrollTop += scrollUp ? -distance : distance
                if (remainingPixels > pixelsToScroll) {
                  frameRef.current = requestAnimationFrame(frame)
                }
              }
            }

            stopScroll()
            frameRef.current = requestAnimationFrame(frame)
          })}
          onPointerLeave={composeEventHandlers(onPointerLeave as any, stopScroll)}
        />
      )
    }
  )
)
