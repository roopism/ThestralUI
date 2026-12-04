import { expect, test } from 'bun:test'
import { createHash } from 'node:crypto'
import { cp, mkdir, mkdtemp, rm, symlink, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { proveGateRejection, runFixtureGate } from './self-test'
import { checkEntries, measureEntries } from './web-entries.gate'

test('S-43, P-30 and T-67 enforce exact coverage, initial measurements, export probes and the one-byte boundary', () => {
  const key = 'thestralui#View'
  const reference = {
    node: 'pinned',
    zlib: 'pinned',
    entries: { [key]: { gzip: 1000, brotli: 700, probe: 'function' } },
  }
  const observed = { ...structuredClone(reference), marginal: {}, violations: [] }
  const bytes = observed.entries[key]
  const incumbent = () => checkEntries(observed, reference, {}, reference)
  expect(incumbent().violations).toEqual([])
  bytes.gzip = 1100
  expect(incumbent().violations).toEqual([])
  expect(() => checkEntries(observed, reference, {})).toThrow(/first-packed-measurement/)
  bytes.gzip++
  expect(incumbent).toThrow(/1101 B gzip, ceiling 1100 B/)
  bytes.gzip = 1000
  bytes.probe = 'undefined'
  expect(incumbent).toThrow(/packed-export-probe/)
  expect(() => checkEntries(observed, observed, {}, reference)).toThrow(
    /packed-export-probe/
  )
  expect(() => checkEntries(observed, { ...reference, entries: {} }, {})).toThrow(
    /missing-packed-entry/
  )
  expect(() => checkEntries({ ...observed, entries: {} }, reference, {})).toThrow(
    /stale-packed-entry/
  )
})

test('the Sheet manifest gets its exact keyboard export measurement and keeps its gzip ceiling', () => {
  const manifest = '@thestralui/sheet/package.json#default'
  const view = '@thestralui/sheet/keyboard-avoiding-view'
  const rows = (gzip: number, brotli: number, hasView = true) => ({
    node: 'pinned',
    zlib: 'pinned',
    entries: {
      [manifest]: { gzip, brotli },
      ...(hasView && { [view]: { gzip: 100, brotli: 80 } }),
    },
  })
  const check = (
    base: ReturnType<typeof rows>,
    recorded: typeof base,
    actual = recorded
  ) => checkEntries({ ...actual, marginal: {}, violations: [] }, recorded, {}, base)
  const before = rows(660, 645, false)
  const landed = rows(728, 715)
  const failure = /@thestralui\/sheet\/package\.json#default/
  expect(check(before, landed).violations).toEqual([])
  expect(() => check(before, landed, rows(727, 715))).toThrow(failure)
  expect(() => check(before, landed, rows(728, 714))).toThrow(failure)
  expect(() => check(before, landed, rows(729, 715))).toThrow(failure)
  expect(check(landed, landed).violations).toEqual([])
  expect(() => check(landed, landed, rows(729, 715))).toThrow(failure)
  const tighter = rows(600, 580)
  expect(() => check(tighter, tighter, rows(601, 580))).toThrow(failure)
})

test('S-44, S-45 and P-31 fail the gate on a retained native module and over-band packed JS plus CSS', async () => {
  const root = await mkdtemp(join(tmpdir(), 'thestralui-packed-fixture-'))
  try {
    const pkg = join(root, 'code/ui/example')
    const comparisons = join(root, 'code/comparisons')
    const fixture = join(comparisons, 'thestralui-bench/src')
    const base = join(root, 'previous')
    const gates = join(root, 'scripts/gates')
    for (const dir of [pkg, fixture, join(base, 'code/comparisons'), gates])
      await mkdir(dir, { recursive: true })
    await cp('.node-version', join(root, '.node-version'))
    await symlink(join(process.cwd(), 'node_modules'), join(root, 'node_modules'), 'dir')
    await symlink(
      join(import.meta.dir, 'web-entries.gate.ts'),
      join(gates, 'web-entries.gate.ts')
    )
    await writeFile(
      join(fixture, 'baseline-styled-view.ts'),
      'globalThis.fixtureView = 1'
    )
    await writeFile(
      join(pkg, 'package.json'),
      JSON.stringify({
        name: 'example',
        version: '1.0.0',
        type: 'module',
        files: ['index.js', 'helper.native.js', 'styles.css', 'native.cjs'],
        exports: {
          '.': './index.js',
          './styles.css': './styles.css',
          './native': './native.cjs',
        },
      })
    )
    await writeFile(join(pkg, 'index.js'), 'export const Button = () => 1')
    await writeFile(
      join(pkg, 'native.cjs'),
      "exports.platform = require('react-native').Platform.OS"
    )
    await writeFile(join(pkg, 'styles.css'), '.example { color: red }')
    const env: NodeJS.ProcessEnv = { ...process.env, W08_BASE_DIR: base }
    delete env.W08_BASE_REF
    delete env.GITHUB_ACTIONS
    const run = () => runFixtureGate(root, ['web-entries'], env)
    const record = async () => {
      const { node, zlib, entries } = measureEntries(root)
      for (const dir of [comparisons, join(base, 'code/comparisons')]) {
        await writeFile(
          join(dir, 'entry-size-baseline.json'),
          JSON.stringify({ node, zlib, entries })
        )
      }
      return entries
    }
    const clean = await record()
    expect(Object.keys(clean).sort()).toEqual([
      'example',
      'example#Button',
      'example/native',
      'example/native#default',
      'example/native#platform',
      'example/styles.css',
    ])
    expect(clean['example/native#platform'].probe).toBe('string')
    await writeFile(
      join(comparisons, 'size-bands.json'),
      JSON.stringify({ example: 'primitives' })
    )
    const pass = run()
    expect(pass.status, pass.output).toBe(0)

    await writeFile(join(pkg, 'helper.native.js'), 'export const Button = () => 2')
    await writeFile(join(pkg, 'index.js'), "export { Button } from './helper.native.js'")
    // Keep JS small. Only the family's exported stylesheet pushes this fixture over its band.
    const css = Array.from({ length: 128 }, (_, n) => {
      const value = createHash('sha256').update(String(n)).digest('hex')
      return `.row-${n}{--data:"${value}"}`
    }).join('\n')
    await writeFile(join(pkg, 'styles.css'), css)
    await record()
    const fail = run()
    expect(fail.status, fail.output).toBe(1)
    proveGateRejection(
      'web-entries',
      pass,
      fail,
      /default-entry-leak.*helper\.native\.js/
    )
    expect(fail.output).toMatch(/default-entry-leak.*helper\.native\.js/)
    expect(fail.output).toMatch(/family-size-band.*1024 B/)
    await writeFile(join(comparisons, 'size-bands.json'), '{}')
    expect(run().output).toMatch(/missing-size-band/)

    await writeFile(
      join(pkg, 'index.js'),
      "import './styles.css'; export const Button = 7"
    )
    const mutated = measureEntries(root)
    expect(mutated.entries['example#Button'].probe).toBe('number')
    expect(
      mutated.violations.some((v) => v.rule === 'extra-asset' && v.snippet === 'example')
    ).toBe(true)
  } finally {
    await rm(root, { recursive: true, force: true })
  }
}, 120_000)
