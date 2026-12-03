import { spawnSync } from 'node:child_process'
import { existsSync, globSync, readFileSync } from 'node:fs'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, extname, join } from 'node:path'
import type { Violation } from '../lib/exceptions'
import type { Gate } from './run'

function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (value && typeof value === 'object') return Object.values(value).flatMap(strings)
  return []
}

const extensions = '{js,jsx,cjs,mjs,ts,tsx,cts,mts}'

function sourceConfig() {
  const workspaces: Record<
    string,
    { entry: string[]; project: string[]; vitest?: { entry: string[] } }
  > = {}
  for (const file of globSync('code/{core,ui}/*/package.json')) {
    const pkg = JSON.parse(readFileSync(file, 'utf8'))
    const dir = dirname(file)
    const entry = new Set<string>(strings(pkg.source))
    // ThestralUI publishes parallel dist and declaration trees with the same source stems.
    for (const target of strings([
      pkg.exports,
      pkg.main,
      pkg.module,
      pkg.types,
      pkg.bin,
    ])) {
      const stem = target.match(
        /^(?:\.\/)?(?:dist\/(?:esm\/|cjs\/)?|types\/)(.+?)(?:\.d)?\.(?:[cm]?[jt]sx?)$/
      )?.[1]
      if (stem) {
        for (const source of globSync('src/' + stem + '.' + extensions, { cwd: dir }))
          entry.add(source)
      } else if (/\.(?:[cm]?[jt]sx?)$/.test(target)) {
        entry.add(target)
      } else if (target.startsWith('./') && extname(target)) {
        const declaration =
          target.slice(0, -extname(target).length) + '.d' + extname(target) + '.ts'
        if (existsSync(join(dir, declaration))) entry.add(declaration)
      }
    }
    workspaces[dir] = {
      entry: [...entry, '**/*.{test,spec,test-d}.' + extensions].map(
        (source) => source + '!'
      ),
      project: ['src/**/*.' + extensions + '!', '*.' + extensions + '!'],
      // These workspace suites consume internal source; Knip otherwise subtracts its dev-only Vitest roots.
      ...(['@thestralui/cli', '@thestralui/components-test'].includes(pkg.name) && {
        vitest: { entry: [] },
      }),
    }
  }
  return { workspaces }
}

export default {
  name: 'unused-library',
  description: 'Check core and UI workspace source for unused files and exports.',
  async run() {
    const temp = await mkdtemp(join(tmpdir(), 'thestralui-knip-'))
    try {
      const config = join(temp, 'knip.json')
      await writeFile(config, JSON.stringify(sourceConfig()))
      const executable = join(import.meta.dir, '../../node_modules/.bin/knip')
      const scan = spawnSync(
        executable,
        [
          '--config',
          config,
          '--workspace',
          './code/{core,ui}/*',
          '--strict',
          '--include',
          'files,exports',
          '--reporter',
          'json',
          '--no-config-hints',
        ],
        { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 }
      )
      if (scan.error) throw scan.error
      if (scan.status !== 0 && scan.status !== 1)
        throw Error(scan.stderr || 'Knip failed')
      if (!scan.stdout.trim()) throw Error(scan.stderr || 'Knip returned no report')
      const violations: Violation[] = []
      for (const { file, files, exports } of JSON.parse(scan.stdout).issues) {
        if (files.length)
          violations.push({ path: file, rule: 'unused-file', snippet: file })
        for (const { name, line } of exports) {
          violations.push({ path: file, rule: 'unused-export', snippet: name, line })
        }
      }
      if (scan.status === 1 && !violations.length)
        throw Error(scan.stderr || 'Knip failed without findings')
      return { violations, notes: [] }
    } finally {
      await rm(temp, { recursive: true, force: true })
    }
  },
} satisfies Gate
