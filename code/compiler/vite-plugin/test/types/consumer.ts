import { thestraluiPlugin } from '@thestralui/vite-plugin'
import type { PluginOption } from 'vite'
import { createThestralUI, type CreateThestralUIProps } from '@thestralui/core'
import type { OpaqueColorValue } from '@thestralui/react-native-types/legacy'
import type { NativeColorValue } from '@thestralui/react-native-types'

declare const nativeColor: OpaqueColorValue
declare const modernNativeColor: NativeColorValue
const themes = {
  light: { color: nativeColor, background: 'white', modern: modernNativeColor },
  dark: { color: nativeColor, background: 'black' },
} satisfies NonNullable<CreateThestralUIProps['themes']>
const nativeConfig = createThestralUI({ themes })
const inferredColor: OpaqueColorValue = nativeConfig.themes.light.color.val
const inferredModernColor: NativeColorValue = nativeConfig.themes.light.modern.val
// @ts-expect-error unrelated objects are not native colors
const invalidThemes: CreateThestralUIProps = { themes: { light: { color: {} } } }

void inferredColor
void inferredModernColor
void invalidThemes

const plugin: PluginOption = thestraluiPlugin({
  components: ['@fixture/components/static'],
  disableExtraction: true,
})

void plugin
