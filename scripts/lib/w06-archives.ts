import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { sourceFiles } from '../gates/integrity'
import type { WorkspacePackage } from '../v3-release-dry-run-lib'
import { sha512, type Fields } from './production-dependencies'
import { sourceRevision } from './source-revision.mjs'
import { packWorkspace, readPackedManifest } from './workspace-archive'

export function cachedArchivePaths(root: string) {
  return sourceFiles(root).filter((path) => /\.(?:tgz|tar\.gz)$/i.test(path))
}

export function tarInventory(archive: string) {
  return execFileSync('tar', ['-tzf', archive], {
    encoding: 'utf8',
    maxBuffer: 32 * 1024 * 1024,
  })
    .trimEnd()
    .split('\n')
}

function inspect(archive: string, path: string) {
  return { path, digest: sha512(readFileSync(archive)), inventory: tarInventory(archive) }
}

type Receipt = {
  source: ReturnType<typeof sourceRevision>
  packages: ReturnType<typeof inspect>[]
  cached: ReturnType<typeof inspect>[]
}

export async function verifiedManifest(
  archive: string,
  inventory?: string[]
): Promise<Fields> {
  if (!inventory) return readPackedManifest(archive)
  const path = 'package/package.json'
  assert.equal(
    inventory.filter((name) => name === path).length,
    1,
    'Expected a single packed manifest'
  )
  const files = await new Bun.Archive(await Bun.file(archive).arrayBuffer()).files()
  const manifest = files.get(path)
  assert(manifest, 'Missing packed manifest')
  return manifest.json()
}

export function prepareArchives(root: string, packages: WorkspacePackage[], dir: string) {
  const source = sourceRevision(root)
  const receipt: Receipt = {
    source,
    packages: packages.map((pkg, index) => {
      const archive = join(dir, index + '.tgz')
      packWorkspace(pkg.dir, archive)
      const manifest = readPackedManifest(archive)
      assert.equal(manifest.name, pkg.name)
      assert.equal(manifest.version, pkg.version)
      return inspect(archive, pkg.relativeDir)
    }),
    cached: cachedArchivePaths(root).map((path) => inspect(join(root, path), path)),
  }
  assert.deepEqual(sourceRevision(root), source, 'Source changed during packing')
  const file = join(dir, 'receipt.json')
  const bytes = Buffer.from(JSON.stringify(receipt))
  writeFileSync(file, bytes)
  return { W06_ARCHIVE_RECEIPT: file, W06_ARCHIVE_DIGEST: sha512(bytes) }
}

export function preparedArchives(root: string, packages: WorkspacePackage[]) {
  const file = process.env.W06_ARCHIVE_RECEIPT
  const digest = process.env.W06_ARCHIVE_DIGEST
  if (!file && !digest) return
  assert(file && digest, 'Incomplete archive receipt')
  const bytes = readFileSync(file)
  assert.equal(sha512(bytes), digest, 'Archive receipt digest mismatch')
  const receipt: Receipt = JSON.parse(bytes.toString())
  assert.deepEqual(
    receipt.source,
    sourceRevision(root),
    'Archive receipt source mismatch'
  )
  assert.deepEqual(
    receipt.packages.map((row) => row.path),
    packages.map((pkg) => pkg.relativeDir)
  )
  assert.deepEqual(
    receipt.cached.map((row) => row.path),
    cachedArchivePaths(root)
  )
  const expectedFiles = ['receipt.json', ...packages.map((_, index) => index + '.tgz')]
  assert.deepEqual(
    readdirSync(dirname(file)).sort(),
    expectedFiles.sort(),
    'Archive directory contents mismatch'
  )
  const checked = <T extends ReturnType<typeof inspect>>(row: T, archive: string) => {
    assert.equal(
      sha512(readFileSync(archive)),
      row.digest,
      'Archive digest mismatch: ' + row.path
    )
    return { ...row, archive }
  }
  return {
    packages: new Map(
      receipt.packages.map((row, i) => [
        row.path,
        checked(row, join(dirname(file), i + '.tgz')),
      ])
    ),
    cached: new Map(
      receipt.cached.map((row) => [row.path, checked(row, join(root, row.path))])
    ),
  }
}
