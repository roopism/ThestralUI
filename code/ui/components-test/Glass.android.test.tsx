import { act } from 'react-test-renderer'
import { expect, test } from 'vitest'
import {
  a11y,
  expectSolidSurfaces,
  loadGlass,
  materialCases,
  themes,
} from './glassNativeFixture'

const blur = { BlurView: 'BlurView' }

test.each(materialCases)(
  'Android draws one $glassStyle tint in $theme',
  async ({ theme, glassStyle, ink, androidIntensity, alphaByte }) => {
    const { tree, find, style, tintLayers } = await loadGlass(blur, theme, glassStyle)
    const [outer, inner] = find('BlurView')
    expect(outer.props).toMatchObject({ tint: 'systemChromeMaterialLight', intensity: 0 })
    expect(inner.props).toMatchObject({
      tint: 'systemChromeMaterialLight',
      intensity: androidIntensity,
    })
    // Expo's light chrome fill is RGB 255/255/255 with this alpha byte.
    expect(Math.floor((255 * 0.97 * inner.props.intensity) / 100)).toBe(alphaByte)
    expect(find('GlassView')).toHaveLength(0)
    expect(find('GlassContainer')).toHaveLength(0)
    expect(tintLayers(outer)).toHaveLength(1)
    expect(style(tintLayers(outer)[0])).toMatchObject({
      backgroundColor: ink,
      pointerEvents: 'none',
    })
    expect(tintLayers(inner)).toHaveLength(0)
    await act(async () => tree.unmount())
  }
)

test.each(themes)(
  'Android draws the solid $theme surfaces when blur is unavailable or transparency is reduced',
  async ({ theme, surface, background }) => {
    const unavailable = await loadGlass({}, theme)
    expectSolidSurfaces(unavailable, surface, background)
    await act(async () => unavailable.tree.unmount())

    a11y.initial = true
    const reduced = await loadGlass(blur, theme)
    expectSolidSurfaces(reduced, surface, background)
    await act(async () => a11y.change(false))
    expect(reduced.find('BlurView')).toHaveLength(2)
    await act(async () => reduced.tree.unmount())
  }
)
