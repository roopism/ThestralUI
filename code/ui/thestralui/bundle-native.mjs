#!/usr/bin/env node

import { bundleNative } from '@thestralui/native-bundle'

// Bundle for production (native.cjs)
await bundleNative({
  entry: 'src/index.ts',
  external: ['@thestralui/native-registry'],
  outDir: 'dist',
  fileName: 'native.cjs',
})

// Bundle for tests (test.cjs)
await bundleNative({
  entry: 'src/index.ts',
  external: ['@thestralui/native-registry'],
  outDir: 'dist',
  fileName: 'test.cjs',
  define: {
    'process.env.NODE_ENV': JSON.stringify('test'),
  },
})
