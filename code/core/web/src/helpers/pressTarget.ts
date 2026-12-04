import type { Insets, LayoutEvent, ThestralUIComponentStateRef } from '../types'

const nativeTargetSize = 44

function insetFor(dimension: unknown) {
  return Math.max(
    0,
    (nativeTargetSize - (typeof dimension === 'number' ? dimension : 0)) / 2
  )
}

type PressProps = {
  hitSlop?: number | Insets | null
  onLayout?: (event: LayoutEvent) => void
}

export function applyNativePressTarget(
  props: PressProps,
  style: { width?: unknown; height?: unknown } | null | undefined,
  state: ThestralUIComponentStateRef & { pressInsets?: { x: number; y: number } }
) {
  const requested = props.hitSlop
  const measured = state.pressInsets
  const x = measured?.x ?? insetFor(style?.width)
  const y = measured?.y ?? insetFor(style?.height)

  // Keep the supplied insets until layout has resolved the actual frame.
  if (measured || requested == null) {
    const all = typeof requested === 'number' ? requested : 0
    const edges = typeof requested === 'object' ? requested : null
    props.hitSlop = {
      left: Math.max(x, edges?.left ?? all),
      right: Math.max(x, edges?.right ?? all),
      top: Math.max(y, edges?.top ?? all),
      bottom: Math.max(y, edges?.bottom ?? all),
    }
  }

  const onLayout = props.onLayout
  props.onLayout = (event) => {
    const { width, height } = event.nativeEvent.layout
    const nextX = insetFor(width)
    const nextY = insetFor(height)
    state.pressInsets = { x: nextX, y: nextY }
    if (nextX !== x || nextY !== y || (!measured && requested != null)) {
      state.setState?.((previous) => ({ ...previous }))
    }
    onLayout?.(event)
  }
}
