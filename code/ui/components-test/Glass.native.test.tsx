import { getDefaultThestralUIConfig } from '@thestralui/config-default'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import TestRenderer, { act } from 'react-test-renderer'

const a11y = vi.hoisted(() => {
  let changed: ((value: boolean) => void) | undefined
  return {
    initial: false,
    subscribe: (cb: (value: boolean) => void) => {
      changed = cb
    },
    change: (value: boolean) => changed?.(value),
  }
})

vi.mock('react-native', async (load) => {
  const rn = await load<typeof import('react-native')>()
  return {
    ...rn,
    AccessibilityInfo: {
      isReduceTransparencyEnabled: () => Promise.resolve(a11y.initial),
      addEventListener: (_event: string, cb: (value: boolean) => void) =>
        a11y.subscribe(cb),
    },
  }
})

type Natives = Partial<Record<'GlassView' | 'GlassContainer' | 'BlurView', string>>
const base = getDefaultThestralUIConfig()

// each case loads Glass afresh: availability is decided once, when the module loads
async function load(
  natives?: Natives,
  theme: 'light' | 'dark' = 'light',
  glassStyle?: 'clear' | 'regular'
) {
  vi.resetModules()
  if (natives) {
    vi.doMock('../glass/src/nativeModules', () => ({ loadGlassModules: () => natives }))
  } else {
    vi.doUnmock('../glass/src/nativeModules')
  }
  const { ThestralUIProvider, createThestralUI } = await import('@thestralui/core')
  const { Glass } = await import('../glass/src/Glass.native')
  const config = createThestralUI({
    ...base,
    themes: {
      ...base.themes,
      light: { ...base.themes.light, ink: '#141315' },
      dark: { ...base.themes.dark, ink: '#f6f6f6' },
    },
  })
  let tree!: TestRenderer.ReactTestRenderer
  await act(async () => {
    tree = TestRenderer.create(
      <ThestralUIProvider config={config} defaultTheme={theme}>
        <Glass.Group spacing="4">
          <Glass
            glassStyle={glassStyle}
            tint="ink/80"
            surface="ink"
            interactive
            borderRadius="6"
            padding="4"
          >
            <Glass testID="inner" glassStyle={glassStyle} />
          </Glass>
        </Glass.Group>
      </ThestralUIProvider>
    )
  })
  const find = (type: string) => tree.root.findAll((node) => String(node.type) === type)
  const style = (node: TestRenderer.ReactTestInstance) =>
    Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))
  const frame = () => find('View').find((node) => style(node).paddingTop !== undefined)!
  const tintLayers = (node: TestRenderer.ReactTestInstance) =>
    node.findAll(
      (child) => String(child.type) === 'View' && style(child).position === 'absolute'
    )
  return { tree, find, style, frame, tintLayers }
}

const full: Natives = {
  GlassView: 'GlassView',
  GlassContainer: 'GlassContainer',
  BlurView: 'BlurView',
}

const materials = [
  {
    theme: 'light',
    glassStyle: 'clear',
    ink: 'rgba(20,19,21,0.8)',
    white: 'rgba(255,255,255,0.25)',
    blurTint: 'systemUltraThinMaterialLight',
    intensity: 50,
    whiteIntensity: 26,
  },
  {
    theme: 'dark',
    glassStyle: 'regular',
    ink: 'rgba(246,246,246,0.8)',
    white: 'rgba(255,255,255,0.6)',
    blurTint: 'systemMaterialDark',
    intensity: 80,
    whiteIntensity: 62,
  },
] as const

beforeEach(() => {
  a11y.initial = false
})
afterEach(() => {
  delete (globalThis as any).expo
})

test.each(materials)(
  'Liquid Glass paints $glassStyle tints in $theme',
  async ({ theme, glassStyle, ink, white }) => {
    const { tree, find, style, tintLayers } = await load(full, theme, glassStyle)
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
  async ({ theme, glassStyle, ink, blurTint, intensity, whiteIntensity }) => {
    const { tree, find, style, tintLayers } = await load(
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
    // the tinted outer Glass gets one tint layer; the untinted inner one none
    expect(tintLayers(outer)).toHaveLength(1)
    expect(style(tintLayers(outer)[0])).toMatchObject({
      backgroundColor: ink,
      pointerEvents: 'none',
    })
    expect(tintLayers(inner)).toHaveLength(0)
    await act(async () => tree.unmount())
  }
)

test.each([
  ['light', '#141315', '#fff'],
  ['dark', '#f6f6f6', '#000'],
] as const)(
  'with neither module it renders the solid %s surfaces',
  async (theme, ink, background) => {
    const { tree, find, style, frame } = await load({}, theme)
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
  ;(globalThis as any).expo = { modules: { ExpoGlassEffect: {}, ExpoBlur: {} } }
  const { loadGlassModules } = await import('../glass/src/nativeModules')
  expect(loadGlassModules()).toEqual({})
  delete (globalThis as any).expo
  expect(loadGlassModules()).toEqual({})
  const { tree, find } = await load()
  expect(find('GlassView')).toHaveLength(0)
  expect(find('BlurView')).toHaveLength(0)
  await act(async () => tree.unmount())
})

test('Reduce Transparency swaps Liquid Glass for the solid surface and back', async () => {
  a11y.initial = true
  const { tree, find, style, frame } = await load(full)
  expect(find('GlassView')).toHaveLength(0)
  expect(find('GlassContainer')).toHaveLength(0)
  expect(style(frame()).backgroundColor).toBeTruthy()
  await act(async () => a11y.change(false))
  expect(find('GlassView')).toHaveLength(2)
  expect(find('GlassContainer')).toHaveLength(1)
  await act(async () => a11y.change(true))
  expect(find('GlassView')).toHaveLength(0)
  await act(async () => tree.unmount())
})
