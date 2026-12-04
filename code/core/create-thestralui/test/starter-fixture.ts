import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

export const starterPath = 'code/starters/remix'
const expoNextPath = 'code/starters/monorepos/expo-next'
export const root = path.resolve(__dirname, '../../../..')
export const workspaceManifests = {
  config: 'code/core/config/package.json',
  thestralui: 'code/ui/thestralui/package.json',
  vitePlugin: 'code/compiler/vite-plugin/package.json',
}
export const readManifest = (file: string) => JSON.parse(fs.readFileSync(file, 'utf8'))

export function createStarterSource(tempDir: string) {
  const source = path.join(tempDir, 'template source')
  fs.mkdirSync(source)
  const git = (...args: string[]) => execFileSync('git', args, { cwd: source })
  git('init', '--initial-branch=main')
  const files = execFileSync(
    'git',
    [
      'ls-files',
      '-z',
      '--cached',
      '--others',
      '--exclude-standard',
      '--',
      starterPath,
      expoNextPath,
      ...Object.values(workspaceManifests),
      'code/core/eslint-plugin/package.json',
      'code/core/core/package.json',
      'patches/react-native-asset-utils@0.88.0.patch',
      'patches/expo-modules-core@58.0.22.patch',
    ],
    {
      cwd: root,
      encoding: 'utf8',
    }
  )
    .split('\0')
    .filter(Boolean)
  for (const file of files) {
    fs.mkdirSync(path.dirname(path.join(source, file)), { recursive: true })
    fs.copyFileSync(path.join(root, file), path.join(source, file))
  }
  const commit = () => {
    git('add', '.')
    git(
      '-c',
      'user.name=Fixture',
      '-c',
      'user.email=fixture@example.invalid',
      '-c',
      'commit.gpgsign=false',
      'commit',
      '-qm',
      'Starter fixture'
    )
  }
  commit()
  return { source, git, commit }
}
