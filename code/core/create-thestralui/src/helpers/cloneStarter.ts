import { execFileSync } from 'node:child_process'
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import type { templates } from '../templates'

// The Remix starter uses independently versioned workspaces.
const workspaceManifests: Record<string, string> = {
  thestralui: 'code/ui/thestralui/package.json',
  '@thestralui/config': 'code/core/config/package.json',
  '@thestralui/vite-plugin': 'code/compiler/vite-plugin/package.json',
}

const git = (args: string[], cwd?: string) => {
  console.info('$ git', ...args)
  return execFileSync('git', args, {
    stdio: process.env.DEBUG ? 'inherit' : 'ignore',
    cwd,
  })
}

export const cloneStarter = async (
  template: (typeof templates)[number],
  resolvedProjectPath: string,
  projectName: string
) => {
  const repo = template.repo
  const checkout = await mkdtemp(join(tmpdir(), 'thestralui-starter-'))
  try {
    const clone = [
      'clone',
      '--depth',
      '1',
      '--filter=blob:none',
      '--sparse',
      '--no-checkout',
      '--',
    ]
    try {
      git([...clone, repo.url, checkout])
    } catch (error) {
      if (!repo.sshFallback) throw error
      console.info('HTTPS failed. Trying SSH.')
      git([...clone, repo.sshFallback, checkout])
    }

    git(
      [
        'sparse-checkout',
        'set',
        '--no-cone',
        `/${repo.dir}/`,
        ...Object.values(workspaceManifests).map((file) => '/' + file),
      ],
      checkout
    )
    git(['fetch', '--depth', '1', '--', 'origin', repo.ref], checkout)
    git(['checkout', '--detach', 'FETCH_HEAD'], checkout)

    const starter = join(checkout, repo.dir)
    const manifestPath = join(starter, 'package.json')
    const manifest = JSON.parse(await readFile(manifestPath, 'utf8'))
    manifest.name = projectName
    for (const dependencies of [manifest.dependencies, manifest.devDependencies]) {
      for (const [name, spec] of Object.entries(dependencies ?? {})) {
        if (spec !== 'workspace:*') continue
        const file = workspaceManifests[name]
        if (!file) throw new Error(`Unknown workspace dependency ${name} in ${repo.dir}`)
        const pkg = JSON.parse(await readFile(join(checkout, file), 'utf8'))
        if (pkg.name !== name || !pkg.version)
          throw new Error(`Invalid workspace manifest at ${file}`)
        const version = template.releaseVersion ?? `^${pkg.version}`
        dependencies[name] =
          name === 'thestralui' ? `npm:@thestralui/thestralui@${version}` : version
      }
    }
    await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n')

    console.info(`Copying ${template.title} into ${projectName}...`)
    await mkdir(dirname(resolvedProjectPath), { recursive: true })
    await mkdir(resolvedProjectPath)
    try {
      await cp(starter, resolvedProjectPath, { recursive: true })
    } catch (error) {
      await rm(resolvedProjectPath, { recursive: true, force: true })
      throw error
    }
  } finally {
    await rm(checkout, { recursive: true, force: true })
  }
}
