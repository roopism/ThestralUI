import remixSteps from './steps/remix'

const source = process.env.THESTRALUI_STARTER_SOURCE

export const templates = [
  {
    title: 'Remix - React Router with Vite',
    value: 'remix',
    packageManager: 'bun' as const,
    repo: {
      url: source || 'https://github.com/thestralui/ThestralUI.git',
      sshFallback: source ? undefined : 'git@github.com:thestralui/ThestralUI.git',
      dir: 'code/starters/remix',
      ref: process.env.THESTRALUI_STARTER_REF || 'main',
    },
    extraSteps: remixSteps,
  },
]
