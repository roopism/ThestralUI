import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { readLock, sha512 } from '../lib/production-dependencies'
import { productionSbom } from '../lib/production-sbom'
import { discoverPublicWorkspacePackages } from '../v3-release-dry-run-lib'
import type { Gate } from './run'
import { packWorkspace, readPackedManifest } from '../lib/workspace-archive'

export default {
  name: 'production-sbom',
  description:
    'Build a CycloneDX inventory from public package archives and their locked production dependencies and check licences and archive digests.',
  async run() {
    const root = process.cwd()
    const lock = readLock(root)
    const dir = mkdtempSync(join(tmpdir(), 'thestralui-sbom-'))
    try {
      const artifacts = new Map<
        string,
        { version: string; integrity: string; license?: unknown }
      >()
      const archive = join(dir, 'package.tgz')
      for (const pkg of await discoverPublicWorkspacePackages(root)) {
        packWorkspace(pkg.dir, archive)
        const manifest = readPackedManifest(archive)
        if (manifest.name !== pkg.name || manifest.version !== pkg.version)
          throw Error('Packed identity mismatch: ' + pkg.name)
        artifacts.set(pkg.name, {
          version: manifest.version,
          integrity: sha512(readFileSync(archive)),
          license: manifest.license,
        })
        rmSync(archive)
      }
      const { bom, violations } = productionSbom(root, lock, artifacts)
      if (process.env.THESTRALUI_SBOM_PATH)
        writeFileSync(
          process.env.THESTRALUI_SBOM_PATH,
          JSON.stringify(bom, null, 2) + '\n'
        )
      return {
        violations,
        notes: [
          `${artifacts.size} workspace archives, ${bom.components.length} production components. Set THESTRALUI_SBOM_PATH to retain CycloneDX JSON.`,
        ],
      }
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  },
} satisfies Gate
