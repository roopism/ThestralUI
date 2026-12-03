export type FrameDrop = {
  kind: 'frame-drop'
  startTime: number
  duration: number
  droppedFrames: number
}

/** Estimate missed JS animation frames during a caller-owned observation window. */
export function startFrameObserver(
  onDrop: (event: FrameDrop) => void,
  frameBudgetMs = 1000 / 60
): () => void {
  if (!Number.isFinite(frameBudgetMs) || frameBudgetMs <= 0) {
    throw new RangeError('frameBudgetMs must be a positive finite number')
  }
  if (
    typeof requestAnimationFrame !== 'function' ||
    typeof cancelAnimationFrame !== 'function'
  ) {
    return () => {}
  }

  const page =
    typeof document !== 'undefined' && 'hidden' in document ? document : undefined
  let previousTime: number | undefined
  let pending: number | undefined

  function tick(timestamp: number) {
    // Queue first so a consumer can cancel the next frame from inside onDrop.
    pending = requestAnimationFrame(tick)
    const startTime = previousTime
    previousTime = timestamp
    if (startTime === undefined) return

    const duration = timestamp - startTime
    const droppedFrames = Math.round(duration / frameBudgetMs) - 1
    if (droppedFrames > 0) {
      try {
        onDrop({ kind: 'frame-drop', startTime, duration, droppedFrames })
      } catch {
        // A failing telemetry consumer must not interrupt the animation.
      }
    }
  }

  function pause() {
    if (pending !== undefined) cancelAnimationFrame(pending)
    pending = undefined
    previousTime = undefined
  }

  function syncVisibility() {
    if (page?.hidden) pause()
    else if (pending === undefined) pending = requestAnimationFrame(tick)
  }

  page?.addEventListener('visibilitychange', syncVisibility)
  syncVisibility()
  return () => {
    page?.removeEventListener('visibilitychange', syncVisibility)
    pause()
  }
}
