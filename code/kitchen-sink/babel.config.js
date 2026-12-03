module.exports = (api) => {
  api.cache(true)

  const plugins = [
    [
      'module-resolver',
      {
        root: ['./'],
        alias: {
          'next/router': './next-router-shim',
        },
      },
    ],
  ]

  return {
    // Expo adds react-native-worklets/plugin when Worklets is installed.
    presets: [['babel-preset-expo', { jsxRuntime: 'automatic' }]],
    plugins,
  }
}
