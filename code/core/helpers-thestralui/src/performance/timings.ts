import type { ProfilerOnRenderCallback } from 'react'
import type { FrameDrop } from './frames'

export type RenderTiming = {
  kind: 'render'
  label: string
  phase: Parameters<ProfilerOnRenderCallback>[1]
  startTime: number
  commitTime: number
  duration: number
}

export type StyleTiming = {
  kind: 'style'
  label: string
  startTime: number
  duration: number
}

export type PerformanceSample = RenderTiming | StyleTiming | FrameDrop

export function deliver<T>(onMeasure: (sample: T) => void, sample: T): void {
  try {
    onMeasure(sample)
  } catch {
    // Telemetry failures must not interrupt application work.
  }
}

/** Adapts React's committed subtree render timings to the RUM callback. */
export function onRenderTiming(
  onMeasure: (sample: RenderTiming) => void
): ProfilerOnRenderCallback {
  return (label, phase, duration, _baseDuration, startTime, commitTime) => {
    deliver(onMeasure, { kind: 'render', label, phase, duration, startTime, commitTime })
  }
}

/** Measures one successful synchronous invocation of an application style resolver. */
export function measureStyle<T>(
  label: string,
  onMeasure: ((sample: StyleTiming) => void) | undefined,
  resolve: () => T
): T {
  if (!onMeasure) return resolve()
  const finish = startStyleTiming(label)
  const result = resolve()
  if (finish) deliver(onMeasure, finish())
  return result
}

export function startStyleTiming(label: string): (() => StyleTiming) | undefined {
  const clock = globalThis.performance
  if (typeof clock?.now !== 'function') return
  const startTime = clock.now()
  return () => ({ kind: 'style', label, startTime, duration: clock.now() - startTime })
}

/** Pass as the sink for a local development trace. */
export function logPerformance(sample: PerformanceSample): void {
  if (process.env.NODE_ENV === 'development') {
    console.debug('[ThestralUI performance]', sample)
  }
}
