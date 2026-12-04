import { starterSteps } from './steps/instructions'

const source = process.env.THESTRALUI_STARTER_SOURCE
const repo = {
  url: source || 'https://github.com/thestralui/ThestralUI.git',
  sshFallback: source ? undefined : 'git@github.com:thestralui/ThestralUI.git',
  ref: process.env.THESTRALUI_STARTER_REF || 'main',
}

export const templates = [
  {
    title: 'Remix - React Router with Vite',
    value: 'remix',
    packageManager: 'bun' as const,
    repo: { ...repo, dir: 'code/starters/remix' },
    extraSteps: starterSteps('To start the Remix development server, run:', ['dev']),
  },
  {
    title: 'Expo + Next.js - native and server-rendered web apps',
    value: 'expo-next',
    packageManager: 'bun' as const,
    repo: { ...repo, dir: 'code/starters/monorepos/expo-next' },
    workspaceDirs: ['apps/expo', 'apps/next', 'packages/design'],
    patches: [
      'patches/react-native-asset-utils@0.88.0.patch',
      'patches/expo-modules-core@58.0.22.patch',
    ],
    extraSteps: starterSteps('Start the Next or Expo development server:', [
      'dev:next',
      'dev:expo',
    ]),
  },
]
