import { execFileSync } from 'node:child_process'
import { afterEach, expect, it, vi } from 'vitest'
import { cloneStarter } from '../src/helpers/cloneStarter'
import type { templates } from '../src/templates'

vi.mock('node:child_process', () => ({
  execFileSync: vi.fn(() => Buffer.from('origin')),
}))
vi.mock('fs-extra', () => ({
  copy: vi.fn(),
  ensureDir: vi.fn(),
  pathExists: async () => true,
}))
vi.mock('rimraf', () => ({ rimraf: vi.fn() }))

afterEach(() => vi.unstubAllEnvs())

it('passes the CI branch to Git as one argument without a shell', async () => {
  const branch = 'feature/review notes'
  vi.stubEnv('GITHUB_HEAD_REF', branch)
  const template: (typeof templates)[number] = {
    title: 'Fixture',
    value: 'fixture',
    type: 'free',
    hidden: false,
    packageManager: 'bun',
    repo: {
      url: 'https://example.invalid/starter',
      sshFallback: '',
      dir: [],
      ref: 'main',
    },
  }
  await cloneStarter(template, '/unused-fixture-path', 'fixture')
  expect(execFileSync).toHaveBeenCalledWith('git', ['switch', '-c', branch], {
    cwd: expect.stringContaining('starter'),
    stdio: 'ignore',
  })
})
