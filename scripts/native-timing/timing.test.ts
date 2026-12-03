import { expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { summarize, qualify, deriveLimits, medianTrial } from './frames'

const raw = (name: string) =>
  readFileSync(join(import.meta.dir, 'fixtures', name), 'utf8')
const frames = raw('press-frames.txt'),
  input = raw('press-input.txt')
function trial() {
  return {
    press: summarize(frames, input),
    scroll: summarize(raw('scroll-frames.txt'), raw('scroll-input.txt')),
  }
}

test('P-17/P-18: replay recorded gfxinfo and commit events, discard flagged/invalid and repeated vsyncs', () => {
  const observed = summarize(frames, input)
  expect(trial()).toEqual({
    press: {
      frames: 24,
      inputs: 15,
      p95FrameMs: 17.066703,
      p95InputToCommitMs: 40.276743,
      deadlineMissFraction: 0,
    },
    scroll: {
      frames: 32,
      inputs: 15,
      p95FrameMs: 21.474047,
      p95InputToCommitMs: 48.63758,
      deadlineMissFraction: 0,
    },
  })
  const oneLate = frames.replace(/^0,.*$/m, (row) => {
    const cells = row.split(',')
    cells[9] = String(Number(cells[17]) - 1)
    return cells.join(',')
  })
  expect(summarize(oneLate, input).deadlineMissFraction).toBe(1 / observed.frames)
  expect(summarize(frames + frames, input + input)).toEqual(observed)
  expect(() => summarize(frames, (input.split('\n')[1] + '\n').repeat(12))).toThrow(
    /5 input/
  )
  expect(() => summarize(frames.replace(/^0,/gm, '1,'), input)).toThrow(/15 frames/)
  expect(() => summarize(frames.replace(/^0,\d+,\d+,/gm, '0,2,,'), input)).toThrow(
    /15 frames/
  )
  expect(() => summarize(frames, input.split('\n').slice(0, 5).join('\n'))).toThrow(
    /5 input/
  )
  expect(() => summarize(frames, input.replace(/=\d+/g, '=0'))).toThrow(/5 input/)
})

test('T-34/P-19/P-21: three independent trials, a derived limit for each metric and a recomputed median', () => {
  const trials = [trial(), trial(), trial()]
  const median = medianTrial(trials)
  const limits = deriveLimits(median)
  expect(limits.press.p95FrameMs).toBe(median.press.p95FrameMs * 1.25)
  expect(limits.scroll.deadlineMissFraction).toBe(
    median.scroll.deadlineMissFraction + 0.03
  )
  qualify(trials, median, limits)
  expect(() => qualify(trials.slice(1), median, limits)).toThrow(/three/)
  expect(() =>
    qualify(trials, { ...median, scroll: { ...median.scroll, p95FrameMs: 0 } }, limits)
  ).toThrow(/median/)
  for (const journey of ['press', 'scroll'] as const) {
    for (const key of [
      'p95InputToCommitMs',
      'p95FrameMs',
      'deadlineMissFraction',
    ] as const) {
      const bad = structuredClone(trials)
      bad[1][journey][key] = limits[journey][key] + 0.001
      expect(() => qualify(bad, median, limits)).toThrow(new RegExp(key))
    }
  }
})
