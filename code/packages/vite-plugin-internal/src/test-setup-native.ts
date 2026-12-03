import { vi } from 'vitest'

// reanimated's upstream mock uses the js module even under native resolution.
// initialize that module through its js entry instead of native css registration.
vi.mock(
  'react-native-reanimated/src/initializers.native.ts',
  async () => import('react-native-reanimated/src/initializers.ts')
)

// Development-mode tests also need the JS implementation behind that mock.
vi.mock(
  'react-native-reanimated/src/ReanimatedModule/reanimatedModuleInstance.native.ts',
  // `as string`: TypeScript resolves only bare literal specifiers (no '.ts' paths without
  // allowImportingTsExtensions); the compiled call keeps the literal Vite must inline
  async () =>
    import(
      'react-native-reanimated/src/ReanimatedModule/reanimatedModuleInstance.ts' as string
    )
)
