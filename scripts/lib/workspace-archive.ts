import { RUNTIME_DEPENDENCY_FIELDS } from '../v3-release-dry-run-lib'
import type { Fields } from './production-dependencies'
import { execFileSync } from 'node:child_process'

export function packWorkspace(dir: string, target: string) {
  execFileSync(
    'bun',
    [
      'pm',
      'pack',
      '--ignore-scripts',
      '--gzip-level',
      '1',
      '--quiet',
      '--filename',
      target,
    ],
    {
      cwd: dir,
      stdio: ['ignore', 'ignore', 'pipe'],
    }
  )
}

export function readPackedManifest(archive: string): Fields {
  return JSON.parse(
    execFileSync('tar', ['-xOzf', archive, 'package/package.json'], { encoding: 'utf8' })
  )
}

export function runtimeLockFields(pkg: Fields) {
  const meta: Fields = {}
  for (const field of RUNTIME_DEPENDENCY_FIELDS) if (pkg[field]) meta[field] = pkg[field]
  const optionalPeers = Object.keys(pkg.peerDependenciesMeta ?? {}).filter(
    (p) => pkg.peerDependenciesMeta?.[p]?.optional
  )
  if (optionalPeers.length) meta.optionalPeers = optionalPeers
  if (pkg.bin) meta.bin = pkg.bin
  return meta
}
