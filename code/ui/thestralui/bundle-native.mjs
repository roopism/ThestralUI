#!/usr/bin/env node

import { bundleNative } from '@thestralui/native-bundle'

// Glass's optional native peers resolve from the app at runtime, not at bundle time.
const external = ['@thestralui/native-registry', 'expo-glass-effect', 'expo-blur']

// Bundle for production (native.cjs)
await bundleNative({
  entry: 'src/index.ts',
  external,
  outDir: 'dist',
  fileName: 'native.cjs',
})

// Bundle for tests (test.cjs)
await bundleNative({
  entry: 'src/index.ts',
  external,
  outDir: 'dist',
  fileName: 'test.cjs',
  define: {
    'process.env.NODE_ENV': JSON.stringify('test'),
  },
})
