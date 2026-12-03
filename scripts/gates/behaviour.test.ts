import { expect, test } from 'bun:test'
import { cp, mkdir, mkdtemp, rm, symlink, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { proveGateRejection, runFixtureGate } from './self-test'

test('the behaviour CLI rejects a source demo missing from the shipped catalog', async () => {
  const repo = resolve(import.meta.dir, '../..')
  const root = await mkdtemp(join(tmpdir(), 'thestralui-behaviour-'))
  try {
    const src = join(root, 'code/demos/src')
    await mkdir(src, { recursive: true })
    await mkdir(join(root, 'scripts'))
    await cp(
      join(repo, 'code/ui/components-test'),
      join(root, 'code/ui/components-test'),
      {
        recursive: true,
        filter: (file) => !file.endsWith('/node_modules'),
      }
    )
    for (const path of [
      'node_modules',
      'tsconfig.json',
      'scripts/gates',
      'code/demos/tsconfig.json',
      'code/kitchen-sink',
      'code/packages',
    ]) {
      await symlink(join(repo, path), join(root, path))
    }
    await cp(join(repo, 'code/demos/src/ButtonDemo.tsx'), join(src, 'ButtonDemo.tsx'))
    const rendererEnv = { ...process.env, W15_BROWSER_PROJECT: '' }
    const clean = runFixtureGate(root, ['behaviour'], rendererEnv)
    expect(clean.status, clean.output).toBe(0)

    await writeFile(
      join(src, 'MissingExportDemo.tsx'),
      'export const MissingExportDemo = () => null\n'
    )
    const seeded = runFixtureGate(root, ['behaviour'], rendererEnv)
    expect(seeded.status, seeded.output).toBe(1)
    expect(seeded.output).toContain('MissingExportDemo renders from the shipped catalog')
    expect(seeded.output).toContain('FAIL behaviour')
    proveGateRejection(
      'behaviour',
      clean,
      seeded,
      /MissingExportDemo renders from the shipped catalog/
    )
  } finally {
    await rm(root, { recursive: true, force: true })
  }
}, 180_000)
