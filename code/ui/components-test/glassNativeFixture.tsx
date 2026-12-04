import { getDefaultThestralUIConfig } from '@thestralui/config-default'
import type { GlassExtraProps } from '@thestralui/glass'
import { afterEach, beforeEach, expect, vi } from 'vitest'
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

export { a11y }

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

// The native entry captures optional host components when its module loads.
export async function loadGlass(
  natives?: Natives,
  theme: 'light' | 'dark' = 'light',
  glassStyle?: 'clear' | 'regular',
  colors: Pick<GlassExtraProps, 'tint' | 'surface'> = { tint: 'ink/80', surface: 'ink' },
  entry?: Pick<typeof import('@thestralui/glass'), 'Glass'> &
    Pick<typeof import('@thestralui/core'), 'ThestralUIProvider' | 'createThestralUI'>
) {
  vi.resetModules()
  if (natives) {
    vi.doMock('../glass/dist/esm/nativeModules.native.js', () => ({
      loadGlassModules: () => natives,
    }))
  } else {
    vi.doUnmock('../glass/dist/esm/nativeModules.native.js')
  }
  // Keep the provider and component in the same module instance after a reset.
  const { ThestralUIProvider, createThestralUI } =
    entry ?? (await import('@thestralui/core'))
  const { Glass } = entry ?? (await import('@thestralui/glass'))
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
            testID="outer"
            glassStyle={glassStyle}
            {...colors}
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
  const frame = () => find('View').find((node) => node.props.testID === 'outer')!
  const tintLayers = (node: TestRenderer.ReactTestInstance) =>
    node.findAll(
      (child) => String(child.type) === 'View' && style(child).position === 'absolute'
    )
  return { tree, find, style, frame, tintLayers }
}

export const themes = [
  { theme: 'light', ink: 'rgba(20,19,21,0.8)', surface: '#141315', background: '#fff' },
  { theme: 'dark', ink: 'rgba(246,246,246,0.8)', surface: '#f6f6f6', background: '#000' },
] as const

const materials = [
  {
    glassStyle: 'regular',
    white: 'rgba(255,255,255,0.6)',
    intensity: 80,
    androidIntensity: 62,
    alphaByte: 153,
  },
  {
    glassStyle: 'clear',
    white: 'rgba(255,255,255,0.25)',
    intensity: 50,
    androidIntensity: 26,
    alphaByte: 64,
  },
] as const

export const materialCases = themes.flatMap((theme) =>
  materials.map((material) => ({ ...theme, ...material }))
)

export function expectSolidSurfaces(
  { find, style }: Awaited<ReturnType<typeof loadGlass>>,
  surface: string,
  background: string
) {
  expect(find('GlassView')).toHaveLength(0)
  expect(find('GlassContainer')).toHaveLength(0)
  expect(find('BlurView')).toHaveLength(0)
  expect(
    style(find('View').find((node) => node.props.testID === 'outer')!).backgroundColor
  ).toBe(surface)
  expect(
    style(find('View').find((node) => node.props.testID === 'inner')!).backgroundColor
  ).toBe(background)
}

beforeEach(() => {
  a11y.initial = false
})

afterEach(() => {
  delete (globalThis as any).expo
})
