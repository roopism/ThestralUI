import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import remixSteps from './steps/remix'

// Read the installed manifest because release packing stamps it after the CLI is built.
export const packageJson = JSON.parse(
  readFileSync(join(__dirname, '../package.json'), 'utf8')
) as { version: string; releaseSourceCommit?: string }
const source = process.env.THESTRALUI_STARTER_SOURCE
const ref = process.env.THESTRALUI_STARTER_REF
const releaseRef = !source && !ref ? packageJson.releaseSourceCommit : undefined

export const templates = [
  {
    title: 'Remix - React Router with Vite',
    value: 'remix',
    packageManager: 'bun' as const,
    releaseVersion: releaseRef ? packageJson.version : undefined,
    repo: {
      url: source || 'https://github.com/thestralui/ThestralUI.git',
      sshFallback: source ? undefined : 'git@github.com:thestralui/ThestralUI.git',
      dir: 'code/starters/remix',
      ref: ref || releaseRef || 'main',
    },
    extraSteps: remixSteps,
  },
]
