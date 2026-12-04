import { act } from 'react-test-renderer'
import { afterEach, expect, test, vi } from 'vitest'
import {
  a11y,
  expectSolidSurfaces,
  loadGlass,
  materialCases as materials,
} from './glassNativeFixture'
// The native accessibility fixture must be installed before the public entry loads.
import { ThestralUIProvider, createThestralUI } from '@thestralui/core'
import { Glass } from '@thestralui/glass'

const full = {
  GlassView: 'GlassView',
  GlassContainer: 'GlassContainer',
  BlurView: 'BlurView',
}

afterEach(() => vi.unstubAllEnvs())

test('Liquid Glass renders the native GlassView with token-resolved props', async () => {
  const { tree, find, style, tintLayers } = await loadGlass(full, 'light', 'clear', {
    tint: 'color/50',
  })
  const [outer] = find('GlassView')
  expect(outer.props).toMatchObject({
    glassEffectStyle: 'clear',
    isInteractive: true,
    colorScheme: 'light',
  })
  expect(outer.props.tintColor).toBeUndefined()
  expect(style(tintLayers(outer)[0]).backgroundColor).toBe('rgba(0,0,0,0.5)')
  expect(style(outer)).toMatchObject({ borderTopLeftRadius: expect.any(Number) })
  expect(style(outer).paddingTop).toEqual(expect.any(Number))
  expect(find('GlassView')).toHaveLength(2)
  expect(find('GlassContainer')[0].props.spacing).toEqual(expect.any(Number))
  expect(tree.root.findAll((node) => node.props.accessible === true)).toHaveLength(0)
  await act(async () => tree.unmount())
})

test('without Liquid Glass it falls back to expo-blur with a token tint layer', async () => {
  const { tree, find, style, tintLayers } = await loadGlass(
    { BlurView: 'BlurView' },
    'light',
    'clear',
    { tint: 'color/50' }
  )
  const [outer] = find('BlurView')
  expect(outer.props).toMatchObject({
    tint: 'systemUltraThinMaterialLight',
    intensity: 50,
  })
  expect(find('GlassView')).toHaveLength(0)
  expect(find('GlassContainer')).toHaveLength(0)
  expect(tintLayers(outer)).toHaveLength(2)
  expect(tintLayers(find('BlurView')[1])).toHaveLength(1)
  expect(style(tintLayers(outer)[0]).backgroundColor).toBe('rgba(0,0,0,0.5)')
  expect(style(tintLayers(find('BlurView')[1])[0]).backgroundColor).toBe(
    'rgba(255,255,255,0.25)'
  )
  await act(async () => tree.unmount())
})

test('with neither module it renders the solid theme surface', async () => {
  const { tree, find, style, frame } = await loadGlass(
    undefined,
    'light',
    'clear',
    { tint: 'color/50' },
    { Glass, ThestralUIProvider, createThestralUI }
  )
  expect(tree.root.findAllByType(Glass)).toHaveLength(2)
  expect(find('GlassView')).toHaveLength(0)
  expect(find('BlurView')).toHaveLength(0)
  expect(style(frame()).backgroundColor).toBeTruthy()
  expect(style(frame()).backgroundColor).toBe('#fff')
  await act(async () => tree.unmount())
})

test.each(materials)(
  'Liquid Glass paints $glassStyle tints in $theme',
  async ({ theme, glassStyle, ink, white }) => {
    const { tree, find, style, tintLayers } = await loadGlass(full, theme, glassStyle)
    const [outer, inner] = find('GlassView')
    expect(outer.props).toMatchObject({
      glassEffectStyle: glassStyle,
      isInteractive: true,
      colorScheme: theme,
    })
    expect(outer.props.tintColor).toBeUndefined()
    expect(inner.props.tintColor).toBeUndefined()
    expect(tintLayers(outer).map(style)).toMatchObject([
      { backgroundColor: ink, pointerEvents: 'none' },
      { backgroundColor: white, pointerEvents: 'none' },
    ])
    expect(tintLayers(inner).map((layer) => style(layer).backgroundColor)).toEqual([
      white,
    ])
    expect(style(outer)).toMatchObject({
      borderTopLeftRadius: expect.any(Number),
      overflow: 'hidden',
    })
    expect(style(outer).paddingTop).toEqual(expect.any(Number))
    expect(find('GlassView')).toHaveLength(2)
    expect(find('GlassContainer')[0].props.spacing).toEqual(expect.any(Number))
    // Glass adds no accessibility nodes of its own
    expect(tree.root.findAll((node) => node.props.accessible === true)).toHaveLength(0)
    await act(async () => tree.unmount())
  }
)

test.each(materials)(
  'expo-blur draws $glassStyle with the $theme tint',
  async ({ theme, glassStyle, ink, androidIntensity: whiteIntensity }) => {
    vi.stubEnv('TEST_NATIVE_PLATFORM', 'android')
    const blurTint = 'systemChromeMaterialLight'
    const intensity = 0
    const { tree, find, style, tintLayers } = await loadGlass(
      { BlurView: 'BlurView' },
      theme,
      glassStyle
    )
    const [outer, inner] = find('BlurView')
    expect(outer.props).toMatchObject({
      tint: blurTint,
      intensity,
    })
    expect(inner.props).toMatchObject({
      tint: 'systemChromeMaterialLight',
      intensity: whiteIntensity,
    })
    expect(find('GlassView')).toHaveLength(0)
    expect(find('GlassContainer')).toHaveLength(0)
    // Android's native view paints the default fill. Only an authored tint gets a layer.
    expect(tintLayers(outer)).toHaveLength(1)
    expect(style(tintLayers(outer)[0])).toMatchObject({
      backgroundColor: ink,
      pointerEvents: 'none',
    })
    expect(tintLayers(inner)).toHaveLength(0)
    await act(async () => tree.unmount())
  }
)

test.each(materials)(
  'iOS blur draws $glassStyle with the $theme tint',
  async ({ theme, glassStyle, ink, intensity: iosIntensity, white }) => {
    const { tree, find, style, tintLayers } = await loadGlass(
      { BlurView: 'BlurView' },
      theme,
      glassStyle
    )
    const [outer, inner] = find('BlurView')
    expect(outer.props).toMatchObject({
      tint: 'systemUltraThinMaterialLight',
      intensity: iosIntensity,
    })
    expect(inner.props).toMatchObject({
      tint: 'systemUltraThinMaterialLight',
      intensity: iosIntensity,
    })
    expect(find('GlassView')).toHaveLength(0)
    expect(find('GlassContainer')).toHaveLength(0)
    expect(tintLayers(outer)).toHaveLength(2)
    expect(style(tintLayers(outer)[0])).toMatchObject({
      backgroundColor: ink,
      pointerEvents: 'none',
    })
    expect(tintLayers(inner)).toHaveLength(1)
    expect(style(tintLayers(inner)[0])).toMatchObject({
      backgroundColor: white,
      pointerEvents: 'none',
    })
    await act(async () => tree.unmount())
  }
)

test.each([
  ['light', '#141315', '#fff'],
  ['dark', '#f6f6f6', '#000'],
] as const)(
  'with neither module it renders the solid %s surfaces',
  async (theme, ink, background) => {
    const { tree, find, style, frame } = await loadGlass({}, theme)
    expect(find('GlassView')).toHaveLength(0)
    expect(find('BlurView')).toHaveLength(0)
    expect(style(frame()).backgroundColor).toBe(ink)
    expect(
      style(find('View').find((node) => node.props.testID === 'inner')!).backgroundColor
    ).toBe(background)
    await act(async () => tree.unmount())
  }
)

test('a missing optional peer is detected safely by the real loader', async () => {
  const { tree, find } = await loadGlass()
  ;(globalThis as any).expo = { modules: { ExpoGlassEffect: {}, ExpoBlur: {} } }
  const { loadGlassModules } = await import('../glass/src/nativeModules')
  expect(loadGlassModules()).toEqual({})
  delete (globalThis as any).expo
  expect(loadGlassModules()).toEqual({})
  expect(find('GlassView')).toHaveLength(0)
  expect(find('BlurView')).toHaveLength(0)
  await act(async () => tree.unmount())

  const entry = await loadGlass(undefined, 'light', 'clear', {})
  expect(entry.style(entry.frame()).backgroundColor).toBeTruthy()
  await act(async () => entry.tree.unmount())
})

test('Reduce Transparency swaps Liquid Glass for the solid surface and back', async () => {
  a11y.initial = true
  const glass = await loadGlass(full)
  const { tree, find, style, frame } = glass
  expect(find('GlassView')).toHaveLength(0)
  expect(find('GlassContainer')).toHaveLength(0)
  expect(style(frame()).backgroundColor).toBeTruthy()
  expectSolidSurfaces(glass, '#141315', '#fff')
  await act(async () => a11y.change(false))
  expect(find('GlassView')).toHaveLength(2)
  expect(find('GlassContainer')).toHaveLength(1)
  await act(async () => a11y.change(true))
  expect(find('GlassView')).toHaveLength(0)
  expectSolidSurfaces(glass, '#141315', '#fff')
  await act(async () => tree.unmount())
})

test('Reduce Transparency restores the dark solid surfaces after blur', async () => {
  const glass = await loadGlass({ BlurView: 'BlurView' }, 'dark')
  expect(glass.find('BlurView')).toHaveLength(2)
  await act(async () => a11y.change(true))
  expectSolidSurfaces(glass, '#f6f6f6', '#000')
  await act(async () => glass.tree.unmount())
})
