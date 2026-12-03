import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import chalk from 'chalk'
import { copy, ensureDir, pathExists, remove } from 'fs-extra'
import { rimraf } from 'rimraf'
import type { templates } from '../templates'

const open = require('opener')

const git = (args: string[], cwd?: string) => {
  console.info('$ git', ...args)
  return execFileSync('git', args, {
    stdio: process.env.DEBUG ? 'inherit' : 'ignore',
    cwd,
  })
}

const thestraluiDir = join(homedir(), '.thestralui-repo-cache')
let targetGitDir = ''

export const cloneStarter = async (
  template: (typeof templates)[number],
  resolvedProjectPath: string,
  projectName: string
) => {
  targetGitDir = join(thestraluiDir, 'thestralui', template.repo.url.split('/').at(-1)!)

  console.info()
  await setupThestralUIDotDir(template)
  const starterDir = join(targetGitDir, ...template.repo.dir)
  console.info()
  console.info(
    `Copying starter from ${starterDir} into ${chalk.blueBright(projectName)}...`
  )
  console.info()

  // if (!(await pathExists(starterDir))) {
  //   console.error(`Missing template for ${template.value} in ${starterDir}`)
  //   process.exit(1)
  // }
  await copy(starterDir, resolvedProjectPath)
  await rimraf(`${resolvedProjectPath}/.git`)

  // rewrite workspace:* versions to real published versions
  rewriteWorkspaceVersions(resolvedProjectPath)

  console.info(chalk.green(`${projectName} created!`))
  console.info()
}

async function setupThestralUIDotDir(template: (typeof templates)[number]) {
  console.info(`Setting up ${chalk.blueBright(targetGitDir)}...`)

  if (process.env.GITHUB_HEAD_REF) {
    try {
      execFileSync('git', ['switch', '-c', process.env.GITHUB_HEAD_REF], {
        cwd: targetGitDir,
        stdio: 'ignore',
      })
    } catch {
      // re-tries branch already exists
    }
  }

  const ref = template.repo.ref

  await ensureDir(thestraluiDir)

  const isInSubDir = template.repo.dir.length > 0
  const sourceGitRepo = template.repo.url
  const sourceGitRepoSshFallback = template.repo.sshFallback

  if (!(await pathExists(targetGitDir))) {
    console.info(`Cloning thestralui base directory`)
    console.info()

    const args = ['clone', '--branch', ref]
    if (isInSubDir) args.push('--depth', '1', '--sparse', '--filter=blob:none')

    try {
      try {
        git([...args, '--', sourceGitRepo, targetGitDir])
      } catch (error) {
        if (sourceGitRepo.startsWith('https://')) {
          console.info('https failed - trying with ssh now...')
          git([...args, '--', sourceGitRepoSshFallback, targetGitDir])
        } else {
          throw error
        }
      }
    } catch (error) {
      if (error instanceof Error) {
        if (
          template.value === 'takeout-pro' ||
          template.value === 'takeout-pro-classic'
        ) {
          if ((error as any)?.stderr?.includes('Repository not found')) {
            console.info(
              chalk.yellow(
                `You don't have access to this starter. Check 🥡 ThestralUI Takeout (https://github.com/roopism/thestralUI) for more info.`
              )
            )
            open('https://github.com/roopism/thestralUI')
            process.exit(0)
          }
        }
      }
      throw error
    }
  } else {
    if (!(await pathExists(join(targetGitDir, '.git')))) {
      console.error(
        `Corrupt ThestralUI directory, please delete ${targetGitDir} and re-run`
      )
      process.exit(1)
    }
  }

  if (isInSubDir) {
    git(['sparse-checkout', 'set', 'code/starters'], targetGitDir)
    console.info()
  }

  try {
    const remoteName = getDefaultRemoteName()
    if (await pathExists(join(targetGitDir, '.git'))) {
      git(['fetch', '--depth', '1', '--', remoteName, ref], targetGitDir)
      git(['checkout', '--detach', 'FETCH_HEAD'], targetGitDir)
      console.info()
    } else {
      console.warn(`Warning: ${targetGitDir} is not a git repository. Skipping update.`)
    }
  } catch (err: any) {
    await remove(targetGitDir)
    console.info(`Error updating: ${err.message} ${err.stack}`)
    console.info(
      `We removed the old template cache, so re-running may fix. If not, please file an issue: https://github.com/roopism/thestralUI`
    )
    process.exit(1)
  }
}

function rewriteWorkspaceVersions(projectPath: string) {
  const pkgPath = join(projectPath, 'package.json')
  try {
    const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'))

    // if the copied project is itself a workspace root (e.g. takeout-pro copies
    // the whole monorepo, packages/* included), leave `workspace:*` alone —
    // bun/yarn/pnpm resolve it natively against the local packages. rewriting
    // would point at versions that don't exist on npm.
    if (pkg.workspaces) {
      return
    }

    // read create-thestralui's own version as the target
    const ctPkgPath = require.resolve('create-thestralui/package.json')
    const ctPkg = JSON.parse(readFileSync(ctPkgPath, 'utf-8'))
    const version = `^${ctPkg.version}`

    let changed = false
    for (const field of ['dependencies', 'devDependencies'] as const) {
      const deps = pkg[field]
      if (!deps) continue
      for (const [key, val] of Object.entries(deps)) {
        if (val === 'workspace:*') {
          deps[key] = version
          changed = true
        }
      }
    }

    if (changed) {
      writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n')
      console.info(chalk.dim(`  Rewrote workspace:* → ${version}`))
    }
  } catch {
    // non-fatal, user can fix manually
  }
}

// Get the default remote name
const getDefaultRemoteName = () => {
  try {
    if (!pathExists(join(targetGitDir, '.git'))) {
      console.warn(
        'Warning: Not in a git repository. Using default remote name "origin".'
      )
      return 'origin'
    }
    const remotes = execFileSync('git', ['remote'], { cwd: targetGitDir })
      .toString()
      .trim()
      .split('\n')
    return remotes[0] || 'origin'
  } catch (error) {
    console.warn('Error getting default remote name:', error)
    console.warn('Using default remote name "origin".')
    return 'origin'
  }
}
