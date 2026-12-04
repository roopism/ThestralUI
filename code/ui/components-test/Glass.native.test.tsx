import { getDefaultThestralUIConfig } from '@thestralui/config-default'
import * as publicCore from '@thestralui/core'
import { Glass as PublicGlass } from '@thestralui/glass'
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

// each case loads Glass afresh: availability is decided once, when the module loads
async function load(natives?: Natives) {
  vi.resetModules()
  if (natives) {
    vi.doMock('../glass/src/nativeModules', () => ({ loadGlassModules: () => natives }))
  } else {
    vi.doUnmock('../glass/src/nativeModules')
  }
  const core = await import('@thestralui/core')
  const { Glass } = await import('../glass/src/Glass.native')
  return renderGlass(Glass, core)
}

async function renderGlass(
  Glass: typeof PublicGlass,
  { ThestralUIProvider, createThestralUI }: typeof publicCore
) {
  const config = createThestralUI(getDefaultThestralUIConfig())
  let tree!: TestRenderer.ReactTestRenderer
  await act(async () => {
    tree = TestRenderer.create(
      <ThestralUIProvider config={config} defaultTheme="light">
        <Glass.Group spacing="4">
          <Glass
            glassStyle="clear"
            tint="color/50"
            interactive
            borderRadius="6"
            padding="4"
          >
            <Glass testID="inner" />
          </Glass>
        </Glass.Group>
      </ThestralUIProvider>
    )
  })
  const find = (type: string) => tree.root.findAll((node) => String(node.type) === type)
  const style = (node: TestRenderer.ReactTestInstance) =>
    Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))
  const frame = () => find('View').find((node) => style(node).paddingTop !== undefined)!
  return { tree, find, style, frame, config }
}

const full: Natives = {
  GlassView: 'GlassView',
  GlassContainer: 'GlassContainer',
  BlurView: 'BlurView',
}

beforeEach(() => {
  a11y.initial = false
})
afterEach(() => {
  delete (globalThis as any).expo
})

test('Liquid Glass renders the native GlassView with token-resolved props', async () => {
  const { tree, find, style } = await load(full)
  const [outer] = find('GlassView')
  expect(outer.props).toMatchObject({
    glassEffectStyle: 'clear',
    isInteractive: true,
    colorScheme: 'light',
  })
  expect(outer.props.tintColor).toMatch(/^(#|rgb|hsl)/)
  expect(style(outer)).toMatchObject({ borderTopLeftRadius: expect.any(Number) })
  expect(style(outer).paddingTop).toEqual(expect.any(Number))
  expect(find('GlassView')).toHaveLength(2)
  expect(find('GlassContainer')[0].props.spacing).toEqual(expect.any(Number))
  // Glass adds no accessibility nodes of its own
  expect(tree.root.findAll((node) => node.props.accessible === true)).toHaveLength(0)
  await act(async () => tree.unmount())
})

test('without Liquid Glass it falls back to expo-blur with a token tint layer', async () => {
  const { tree, find, style } = await load({ BlurView: 'BlurView' })
  const [outer] = find('BlurView')
  expect(outer.props).toMatchObject({
    tint: 'systemUltraThinMaterialLight',
    intensity: 50,
  })
  expect(find('GlassView')).toHaveLength(0)
  expect(find('GlassContainer')).toHaveLength(0)
  const tintLayers = (node: TestRenderer.ReactTestInstance) =>
    node.findAll(
      (child) => String(child.type) === 'View' && style(child).position === 'absolute'
    )
  // the tinted outer Glass gets one tint layer; the untinted inner one none
  expect(tintLayers(outer)).toHaveLength(1)
  expect(tintLayers(find('BlurView')[1])).toHaveLength(0)
  await act(async () => tree.unmount())
})

test('with neither module it renders the solid theme surface', async () => {
  const { tree, find, style, frame } = await load({})
  expect(find('GlassView')).toHaveLength(0)
  expect(find('BlurView')).toHaveLength(0)
  expect(style(frame()).backgroundColor).toBeTruthy()
  await act(async () => tree.unmount())
})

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

  const entry = await renderGlass(PublicGlass, publicCore)
  expect(entry.style(entry.frame()).backgroundColor).toBeTruthy()
  await act(async () => entry.tree.unmount())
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
