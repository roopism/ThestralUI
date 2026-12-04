# Changes since 3.3.3

These candidate versions use the npm releases pinned in `releases.json`.
Exact entry-specific breaking changes and consumer instructions are in
[`migrations.json`](./migrations.json).

## Additions in 3.4.0

| Package | Public change |
| --- | --- |
| `@thestralui/core` | The root, `/native`, and `/native-test` export `MessageProvider`, `useMessages`, `MessageCatalog`, and `useReducedMotion`. Pass a partial catalog to a provider. Omitted entries inherit from the parent. |
| `@thestralui/web` | The root exports `useReducedMotion()`. TypeScript also resolves the side-effect import `import '@thestralui/web/reset.css'`. |
| `@thestralui/button` | `ButtonBehaviorProps` and `useButton` explicitly accept optional `id`, `title`, `aria-label`, `aria-labelledby`, `accessibilityLabel`, and `accessibilityLabelledBy`. `ButtonFrame` accepts `variant="soft"` for a full-width frame with a hairline border. |
| `@thestralui/checkbox-headless` | `useCheckbox` returns `checkboxProps` with optional `accessible` and `aria-required`. |
| `@thestralui/radio-headless` | `useRadioGroup` can return `aria-required` on the frame. `useRadioGroupItem` accepts and forwards `aria-label`. |
| `@thestralui/switch-headless` | The native `useSwitch` props include `role` and `aria-checked`. The web props include optional `aria-required`. |
| `@thestralui/use-keyboard-visible` | `useKeyboardFrame()` returns the native keyboard's end coordinates when available. On web it returns `undefined`. |
| `@thestralui/themes` | Generated themes expose `border-color-disabled` for disabled borders and outlines. Existing authored themes can omit it. |

## Component contracts in 4.0.0

The new `KeyboardAvoidingView` and its props type are available from
`thestralui` and `@thestralui/sheet/keyboard-avoiding-view`. Place a trailing action
below a flexing scroll view to keep it reachable while typing.
[Form example](../../docs/reference/components/keyboard-avoiding-view/4.0.0.mdx)

| Package | Consumer change |
| --- | --- |
| `@thestralui/radio-group` | `RadioGroup` accepts optional `dir`. Forward `'ltr'` or `'rtl'`, or omit the prop to inherit direction. Derive wrapper props from the current component. |
| `@thestralui/select` | `SelectValue` and `Select.Value` accept optional `separator`. Omit it for the catalog's multi-selection separator. Derive component statics from this release. The selection-value type still uses its single-value and multiple-value modes. `SelectContextValue` also has optional sheet viewport ID and change callback members. |
| `@thestralui/ui` | Update exact component and compound-static annotations for the radio, select, and scroll-related re-exports. |
| `thestralui` | The styled Button adds optional `title`. Its other accessible-name props retain their existing input types. It accepts `variant="soft"` for a full-width tinted bar. Derive frame props from `typeof ButtonFrame` to include the new variant. Wrappers around `facets.interactive` can read its disabled border and outline styles directly. The styled radio frame, Select parts, and scrolling components carry the new underlying contracts. Rebuild typed skins against their current exports. The root, `/web`, `/native`, and `/native-test` also export `MessageProvider` and the `MessageCatalog` type. Import `useMessages` from `@thestralui/core`. |

## React Native and scroll handles in 4.0.0

`@thestralui/react-native-types` now defines `InnerViewInstance` as
`ViewInstance | HTMLDivElement`. Use `React.Ref<InnerViewInstance>` when a
component can render on either platform. For a platform-specific ref, use the
corresponding member of the union. A native `getInnerViewRef()` can also return
`null`. Check the result before accessing platform-specific members.

This applies to `ScrollView` in `@thestralui/scroll-view`, `SheetScrollView` and
the `ScrollView` static on `Sheet` and `SheetControlled` in `@thestralui/sheet`,
and the scroll members of `Popover` and `Menu` in `@thestralui/popover` and
`@thestralui/menu`. Re-infer forwarded refs and compound statics when upgrading
these packages and their `@thestralui/ui` or `thestralui` re-exports.

Ordinary `ReadOnlyNode` values retain a string `textContent`.
`ReactNativeDocument` specializes the node's text type to `null`. Use
`ReadOnlyNode<string | null>` when a function handles both kinds of node.

## Native runtime defaults

| Candidate | Consumer change |
| --- | --- |
| `@thestralui/config` and `@thestralui/config-default` 4.0.0 | The v5, v5-subtle, v6, and fallback defaults use Reanimated on iOS/Android and CSS on web. Both platforms retain their shared presets. To use RN Animated without loading Reanimated, compose `@thestralui/config/v6-base` with `@thestralui/themes` and `@thestralui/config/animations-rn`. |
| `@thestralui/animations-reanimated` 4.0.0 | Install `react-native-reanimated@4.7.1` and `react-native-worklets@0.13.0` in the app. Bare React Native needs `react-native-worklets/plugin` last in Babel. Expo's Babel preset configures it automatically. Rebuild native binaries. |
| `@thestralui/native-registry` and `thestralui` 4.0.0 | The native UI entry automatically registers an available registry. Include the registry and `react-native-nitro-modules@0.37.1` in the app for autolinking, install iOS pods, and rebuild. Binaries without the module render themes through React. |
| `@thestralui/web` and `@thestralui/core` 3.4.0, `thestralui` 4.0.0 | `createThestralUI` accepts the optional boolean `settings.nativeStyleEngine`. Set it to `false` to use the React theme path on native. Compiler style-table emission still uses `experimental.nativeFastPath`. |
