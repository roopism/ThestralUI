// The native registry needs react-native-nitro-modules, an optional peer. Without it, skip native
// autolinking so apps still build; the JS entry then reports isAvailable() === false and the
// style engine falls back to React rendering.
let hasNitro = true
try {
  require.resolve('react-native-nitro-modules/package.json', { paths: [__dirname] })
} catch {
  hasNitro = false
}

module.exports = {
  dependency: { platforms: hasNitro ? {} : { ios: null, android: null } },
}
