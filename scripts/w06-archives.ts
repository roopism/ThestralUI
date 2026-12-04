import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { discoverPublicWorkspacePackages } from './v3-release-dry-run-lib'
import { prepareArchives } from './lib/w06-archives'

// Node owns each pack and tar child through completion on emulated Linux.
async function verify() {
  const dir = mkdtempSync(join(tmpdir(), 'w06-archives-'))
  try {
    const root = process.cwd()
    const packages = await discoverPublicWorkspacePackages(root)
    const evidence = prepareArchives(root, packages, dir)
    execFileSync('bun', ['run', 'gates:w06:verify'], {
      env: { ...process.env, ...evidence },
      stdio: 'inherit',
    })
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}

void verify()
