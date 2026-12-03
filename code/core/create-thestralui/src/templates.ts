import type { ExtraSteps } from './steps/types'

import chalk from 'chalk'

import remixSteps from './steps/remix'
import starterFree from './steps/starter-free'
import takeoutSteps from './steps/takeout'

export const thestraluiStarterReleaseRef = 'starter/v3-beta.3'

export const templates: Array<{
  title: string
  value: string
  type: 'free' | 'premium' | 'included-in-monorepo'
  hidden: boolean
  packageManager: 'yarn' | 'npm' | 'pnpm' | 'bun'
  repo: { url: string; sshFallback: string; dir: string[]; ref: string }
  extraSteps?: ExtraSteps
}> = [
  {
    title: `${chalk.bold.underline(
      `🥡 ${chalk.magenta('Takeout')} ${chalk.green('Free')}`
    )} - Full stack starter: https://github.com/roopism/thestralUI`,
    value: 'takeout-free',
    type: 'free',
    hidden: false,
    packageManager: 'bun',
    repo: {
      url: `https://github.com/thestralui/takeout-free`,
      sshFallback: `git@github.com:thestralui/takeout-free.git`,
      dir: [],
      ref: 'main',
    },
    extraSteps: starterFree,
  },

  {
    title: `${chalk.bold.underline(
      `🥡 ${chalk.magenta('Takeout')} ${chalk.red('Pro')}`
    )} - Full featured starter: https://github.com/roopism/thestralUI`,
    value: `takeout-pro`,
    type: 'premium',
    packageManager: 'yarn',
    hidden: false,
    repo: {
      url: `https://github.com/thestralui/takeout2`,
      sshFallback: `git@github.com:thestralui/takeout2.git`,
      dir: [],
      ref: 'main',
    },
    extraSteps: takeoutSteps,
  },

  {
    title: `${chalk.bold.underline(
      `🥡 ${chalk.magenta('Takeout')} ${chalk.yellow('Pro Classic')}`
    )} - Original Pro starter: https://github.com/roopism/thestralUI`,
    value: `takeout-pro-classic`,
    type: 'premium',
    packageManager: 'yarn',
    hidden: false,
    repo: {
      url: `https://github.com/thestralui/takeout`,
      sshFallback: `git@github.com:thestralui/takeout.git`,
      dir: [],
      ref: 'main',
    },
    extraSteps: takeoutSteps,
  },

  {
    title: `Remix - Remix with Vite`,
    value: 'remix',
    type: 'free',
    hidden: false,
    packageManager: 'bun',
    repo: {
      url: `https://github.com/roopism/thestralUI`,
      sshFallback: `git@github.com:thestralui/thestralui.git`,
      dir: ['code', 'starters', 'remix'],
      ref: thestraluiStarterReleaseRef,
    },
    extraSteps: remixSteps,
  },

  {
    title: `Next + Expo - Production ready monorepo`,
    value: 'starter-free',
    type: 'free',
    hidden: false,
    packageManager: 'yarn',
    repo: {
      url:
        process.env.STARTER_FREE_REPO_SOURCE ||
        `https://github.com/thestralui/starter-free.git`,
      sshFallback: `git@github.com:thestralui/starter-free.git`,
      dir: [],
      ref: 'main',
    },
    extraSteps: starterFree,
  },
]
