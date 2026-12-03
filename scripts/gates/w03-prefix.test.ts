import { expect, test } from 'bun:test'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { runFixtureGate } from './self-test'

test('the workstream prefix runs every matching gate and propagates a failure', async () => {
  const root = await mkdtemp(join(tmpdir(), 'gate-prefix-'))
  try {
    const dir = join(root, 'scripts/gates')
    await mkdir(dir, { recursive: true })
    for (const name of ['w03-one', 'w03-two', 'w04-three']) {
      const violations =
        name === 'w03-two' ? [{ path: 'fixture.ts', rule: 'seed', snippet: 'two' }] : []
      await writeFile(
        join(dir, name + '.gate.ts'),
        `export default { name:${JSON.stringify(name)},description:'fixture',async run(){return {notes:[],violations:${JSON.stringify(violations)}}}}`
      )
    }
    const result = runFixtureGate(root, ['--prefix', 'w03-'])
    expect(result.status, result.output).toBe(1)
    expect(result.output).toContain('PASS w03-one')
    expect(result.output).toContain('FAIL w03-two')
    expect(result.output).toContain('2 gates run, 1 failures')
    expect(result.output).not.toContain('w04-three')
  } finally {
    await rm(root, { recursive: true, force: true })
  }
})
