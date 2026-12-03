import assert from 'node:assert/strict'

export const journeys = ['press', 'scroll'] as const
export const metrics = [
  'p95FrameMs',
  'deadlineMissFraction',
  'p95InputToCommitMs',
] as const
export type Metrics = Record<(typeof metrics)[number], number>
export type Limits = Record<(typeof journeys)[number], Metrics>
export type Trial = Record<
  (typeof journeys)[number],
  Metrics & { frames: number; inputs: number }
>

export function summarize(frames: string, logcat: string) {
  const times: number[] = [],
    inputs: number[] = []
  const seen = new Set<number>()
  let late = 0
  for (const part of frames.split('---PROFILEDATA---')) {
    const [header, ...rows] = part.trim().split(/\r?\n/)
    if (!header.startsWith('Flags,')) continue
    const fields = header.split(',')
    const indexes = ['Flags', 'IntendedVsync', 'FrameCompleted', 'FrameDeadline'].map(
      (k) => fields.indexOf(k)
    )
    assert.ok(
      indexes.every((i) => i >= 0),
      'Incomplete framestats header'
    )
    for (const row of rows) {
      const cells = row.split(',')
      const [flags, start, end, deadline] = indexes.map((i) =>
        /^\d+$/.test(cells[i] ?? '') ? Number(cells[i]) : NaN
      )
      if (
        flags !== 0 ||
        ![start, end, deadline].every(Number.isSafeInteger) ||
        start <= 0 ||
        end <= start ||
        deadline <= start ||
        seen.has(start)
      )
        continue
      seen.add(start)
      times.push((end - start) / 1e6)
      if (end > deadline) late++
    }
  }
  for (const line of new Set(logcat.split(/\r?\n/))) {
    const ns = Number(
      line.match(/\bUldFrameProbe\s*: inputToFrameCommitNs=(\d+)\s*$/)?.[1]
    )
    if (Number.isSafeInteger(ns) && ns > 0) inputs.push(ns / 1e6)
  }
  assert.ok(times.length >= 15, 'Need at least 15 frames')
  assert.ok(inputs.length >= 5, 'Need at least 5 input samples')
  const p95 = (xs: number[]) => xs.sort((a, b) => a - b)[Math.ceil(xs.length * 0.95) - 1]
  return {
    frames: times.length,
    inputs: inputs.length,
    p95FrameMs: p95(times),
    deadlineMissFraction: late / times.length,
    p95InputToCommitMs: p95(inputs),
  }
}

export function medianTrial(trials: Trial[]): Limits {
  assert.equal(trials.length, 3, 'Expected three timing trials')
  const median = (journey: keyof Trial) =>
    Object.fromEntries(
      metrics.map((k) => [k, trials.map((t) => t[journey][k]).sort((a, b) => a - b)[1]])
    ) as Metrics
  return { press: median('press'), scroll: median('scroll') }
}

export function deriveLimits(reference: Limits): Limits {
  const limit = (m: Metrics) => ({
    p95FrameMs: m.p95FrameMs * 1.25,
    p95InputToCommitMs: m.p95InputToCommitMs * 1.25,
    deadlineMissFraction: m.deadlineMissFraction + 0.03,
  })
  return { press: limit(reference.press), scroll: limit(reference.scroll) }
}

export function qualify(trials: Trial[], reported: Limits, limits: Limits) {
  assert.deepEqual(
    reported,
    medianTrial(trials),
    'Retained trials disagree with reported median'
  )
  for (const [i, trial] of [...trials, reported].entries()) {
    for (const j of journeys) {
      for (const k of metrics) {
        const n = trial[j][k],
          cap = limits[j][k]
        assert.ok(
          Number.isFinite(n) && n >= 0 && Number.isFinite(cap) && n <= cap,
          `${j} ${i === 3 ? 'median' : 'trial ' + (i + 1)} ${k} ${n} exceeds ${cap}`
        )
      }
    }
  }
}
