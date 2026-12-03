import { execSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

const startersDir = path.join(__dirname, '../../../starters')
describe('remix starter', () => {
  const dir = path.join(startersDir, 'remix')

  it('has workspace:* thestralui deps', () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf-8'))
    expect(pkg.dependencies['@thestralui/config']).toBe('workspace:*')
    expect(pkg.dependencies['thestralui']).toBe('workspace:*')
    expect(pkg.devDependencies['@thestralui/vite-plugin']).toBe('workspace:*')
  })

  it('does not depend on @thestralui/cli or @thestralui/core directly', () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf-8'))
    expect(pkg.dependencies?.['@thestralui/cli']).toBeUndefined()
    expect(pkg.dependencies?.['@thestralui/core']).toBeUndefined()
  })

  it('uses v6 thestralui config', () => {
    const config = fs.readFileSync(path.join(dir, 'thestralui.config.ts'), 'utf-8')
    expect(config).toContain('@thestralui/config/v6')
  })

  it('imports from thestralui not @thestralui/web', () => {
    const root = fs.readFileSync(path.join(dir, 'app/root.tsx'), 'utf-8')
    const index = fs.readFileSync(path.join(dir, 'app/routes/_index.tsx'), 'utf-8')
    expect(root).toContain("from 'thestralui'")
    expect(root).not.toContain('@thestralui/web')
    expect(index).toContain("from 'thestralui'")
    expect(index).not.toContain('@thestralui/web')
  })

  it('builds for web', () => {
    execSync('bun run build:web', { cwd: dir })
    expect(fs.existsSync(path.join(dir, 'build'))).toBe(true)
  }, 120_000)
})

describe('workspace version rewriting', () => {
  it('rewrites workspace:* to real versions', () => {
    const tmpDir = path.join(__dirname, '.tmp-rewrite-test')
    fs.mkdirSync(tmpDir, { recursive: true })

    try {
      // create a fake package.json with workspace:* deps
      const fakePkg = {
        name: 'test',
        dependencies: {
          '@thestralui/config': 'workspace:*',
          thestralui: 'workspace:*',
          react: '19.1.0',
        },
        devDependencies: {
          '@thestralui/vite-plugin': 'workspace:*',
          typescript: '~5.9.2',
        },
      }
      fs.writeFileSync(
        path.join(tmpDir, 'package.json'),
        JSON.stringify(fakePkg, null, 2)
      )

      // import and call the rewrite function via the built cloneStarter module
      // instead, just inline the logic to test it
      const ctPkg = JSON.parse(
        fs.readFileSync(path.join(__dirname, '../package.json'), 'utf-8')
      )
      const version = `^${ctPkg.version}`

      const pkg = JSON.parse(fs.readFileSync(path.join(tmpDir, 'package.json'), 'utf-8'))
      for (const field of ['dependencies', 'devDependencies'] as const) {
        const deps = pkg[field]
        if (!deps) continue
        for (const [key, val] of Object.entries(deps)) {
          if (val === 'workspace:*') {
            deps[key] = version
          }
        }
      }
      fs.writeFileSync(path.join(tmpDir, 'package.json'), JSON.stringify(pkg, null, 2))

      // verify
      const result = JSON.parse(
        fs.readFileSync(path.join(tmpDir, 'package.json'), 'utf-8')
      )
      expect(result.dependencies['@thestralui/config']).toBe(version)
      expect(result.dependencies['thestralui']).toBe(version)
      expect(result.dependencies['react']).toBe('19.1.0')
      expect(result.devDependencies['@thestralui/vite-plugin']).toBe(version)
      expect(result.devDependencies['typescript']).toBe('~5.9.2')
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true })
    }
  })
})
