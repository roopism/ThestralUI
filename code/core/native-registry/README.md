# @thestralui/native-registry

The registry applies theme updates to eligible Fabric views through a C++
ShadowTree commit. The native `thestralui` entry installs it automatically.
Expo Go, tests, and app binaries without the module use the React theme path.

## Native setup

The registry supports React Native 0.82 and newer. Add the native dependencies
to the app package, install the iOS pods, and rebuild the iOS and Android apps.

```sh
bun add @thestralui/native-registry react-native-nitro-modules@0.37.1
npx pod-install
```

To opt out at startup, pass `settings.nativeStyleEngine: false` to
`createThestralUI`. To opt out for one component, pass `disableNativeStyle` to
that component. Apps using only `@thestralui/core` can register an available
engine explicitly with `setNativeStyleEngine`.

## Compiler integration

The compiler can emit style tables for flattened themed hosts when you enable
its experimental output in `thestralui.build.ts`.

```ts
import type { ThestralUIBuildOptions } from 'thestralui'

export default {
  config: './thestralui.config.ts',
  components: ['thestralui'],
  experimental: {
    nativeFastPath: true,
  },
} satisfies ThestralUIBuildOptions
```

The compiler flag defaults to `false`. The runtime handles ordinary ThestralUI
components independently. Compiled views fall back to the React theme hook
when the engine is unavailable or disabled.
