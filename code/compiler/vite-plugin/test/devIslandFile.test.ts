import { expect, test } from 'vitest'
import { findDevIslandFile } from '../src/zeroRuntime'

test('dev island routes resolve only exact filenames produced by the build', () => {
  const bundles = [{ file: '/build/thestralui-islands/profile.js' }]
  expect(findDevIslandFile(bundles, 'profile.js')).toBe(bundles[0].file)
  for (const name of ['other.js', 'profile', 'nested/profile.js', '']) {
    expect(findDevIslandFile(bundles, name)).toBeUndefined()
  }
})
