import '@testing-library/jest-dom'

import { getDefaultThestralUIConfig } from '@thestralui/config-default'
import { ThestralUIProvider, createThestralUI } from '@thestralui/core'
import { Glass, type GlassExtraProps } from '@thestralui/glass'
import { act, render } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'

const env = {
  reduced: false,
  blur: true,
  listeners: new Set<() => void>(),
}
const originalMatchMedia = window.matchMedia
window.matchMedia = (query: string) =>
  query !== '(prefers-reduced-transparency: reduce)'
    ? originalMatchMedia(query)
    : ({
        get matches() {
          return env.reduced
        },
        addEventListener: (_: string, cb: () => void) => env.listeners.add(cb),
        removeEventListener: (_: string, cb: () => void) => env.listeners.delete(cb),
      } as unknown as MediaQueryList)
globalThis.CSS = {
  ...globalThis.CSS,
  supports: (property: string) => env.blur && property.endsWith('backdrop-filter'),
} as typeof CSS

const base = getDefaultThestralUIConfig()
const conf = createThestralUI({
  ...base,
  themes: {
    ...base.themes,
    light: { ...base.themes.light, background: '#d8c8e8', ink: '#141315' },
    dark: { ...base.themes.dark, background: '#392e50', ink: '#f6f6f6' },
  },
})

// atomic styles live in stylesheet rules, so read the declarations that match the element
function declared(element: Element, property: string) {
  const values: string[] = []
  for (const sheet of Array.from(document.styleSheets)) {
    for (const rule of Array.from(sheet.cssRules) as CSSStyleRule[]) {
      if (rule.selectorText && element.matches(rule.selectorText)) {
        const value = rule.style.getPropertyValue(property)
        if (value) values.push(value)
      }
    }
  }
  return values.concat((element as HTMLElement).style.getPropertyValue(property) || [])
}

// jsdom exposes the theme variable and its root color alias separately.
function themeColor(glass: Element, token: string) {
  const scope = glass.closest('.t_light, .t_dark')!
  const value = getComputedStyle(scope).getPropertyValue(token).trim()
  const alias = /^var\((--[\w-]+)\)$/.exec(value)
  return alias
    ? getComputedStyle(document.documentElement).getPropertyValue(alias[1]).trim()
    : value
}

function renderGlass(props: GlassExtraProps = {}, theme = 'light') {
  return render(
    <ThestralUIProvider config={conf} defaultTheme={theme}>
      <Glass.Group data-testid="group" spacing="4">
        <Glass data-testid="glass" borderRadius="4" padding="4" {...props}>
          <span>Now playing</span>
        </Glass>
      </Glass.Group>
    </ThestralUIProvider>
  )
}

afterEach(() => {
  env.reduced = false
  env.blur = true
})

test('web Glass blurs the backdrop and tints it with the surface token', () => {
  const { getByTestId, getByText } = renderGlass({ tint: 'background' })
  const glass = getByTestId('glass')
  expect(glass.parentElement).toBe(getByTestId('group'))
  expect(getByTestId('group')).not.toHaveAttribute('spacing')
  expect(declared(glass, 'backdrop-filter').join()).toContain('blur(24px)')
  expect(declared(glass, 'background-color').length).toBeGreaterThan(0)
  expect(declared(glass, 'background-color')).toEqual(['var(--background)'])
  expect(themeColor(glass, '--background')).toBe('#d8c8e8')
  expect(getByText('Now playing').parentElement).toBe(glass)
  expect(glass).not.toHaveAttribute('role')
})

test('web Glass blurs the backdrop behind its children', () => {
  const { getByTestId, getByText } = renderGlass()
  const glass = getByTestId('glass')
  // the group is a plain layout container on web
  expect(glass.parentElement).toBe(getByTestId('group'))
  expect(getByTestId('group')).not.toHaveAttribute('spacing')
  expect(declared(glass, 'backdrop-filter').join()).toContain('blur(24px)')
  expect(declared(glass, 'background-color').length).toBeGreaterThan(0)
  expect(getByText('Now playing').parentElement).toBe(glass)
  // no role or extra accessible node of its own
  expect(glass).not.toHaveAttribute('role')
})

test.each([
  ['regular', 'blur(24px)', 'rgba(255,255,255,0.6)'],
  ['clear', 'blur(8px)', 'rgba(255,255,255,0.25)'],
] as const)(
  '%s has a translucent white fill over an unamplified backdrop',
  (glassStyle, filter, fill) => {
    const { getByTestId } = renderGlass({ glassStyle, surface: 'ink' }, 'dark')
    const glass = getByTestId('glass')
    expect(declared(glass, 'backdrop-filter')).toEqual([filter])
    expect(getComputedStyle(glass).backgroundColor.replaceAll(' ', '')).toBe(fill)
  }
)

test.each(['light', 'dark'])(
  'an explicit tint retains its theme token and alpha in %s',
  (theme) => {
    const { getByTestId } = renderGlass({ tint: 'ink/80' }, theme)
    expect(declared(getByTestId('glass'), 'background-color')).toEqual([
      'color-mix(in srgb, var(--ink) 80%, transparent)',
    ])
    expect(themeColor(getByTestId('glass'), '--ink')).toBe(
      theme === 'light' ? '#141315' : '#f6f6f6'
    )
  }
)

test('prefers-reduced-transparency renders the solid surface and follows changes', () => {
  env.reduced = true
  const { getByTestId } = renderGlass()
  expect(declared(getByTestId('glass'), 'backdrop-filter')).toEqual([])
  expect(declared(getByTestId('glass'), 'background-color')).toEqual([
    'var(--background)',
  ])
  expect(themeColor(getByTestId('glass'), '--background')).toBe('#d8c8e8')
  act(() => {
    env.reduced = false
    env.listeners.forEach((cb) => cb())
  })
  expect(declared(getByTestId('glass'), 'backdrop-filter').join()).toContain('blur(')
})

test('browsers without backdrop-filter get the solid surface', () => {
  env.blur = false
  const { getByTestId } = renderGlass({ tint: 'color/50', surface: 'ink' }, 'dark')
  const glass = getByTestId('glass')
  expect(declared(glass, 'backdrop-filter')).toEqual([])
  expect(declared(glass, 'background-color').length).toBeGreaterThan(0)
  expect(declared(glass, 'background-color')).toEqual(['var(--ink)'])
  expect(themeColor(glass, '--ink')).toBe('#f6f6f6')
})

test.each([
  ['regular', 'blur(24px)', 'rgba(255,255,255,0.6)'],
  ['clear', 'blur(8px)', 'rgba(255,255,255,0.25)'],
] as const)(
  '%s keeps its white fill in a colored light theme',
  (glassStyle, filter, fill) => {
    const { getByTestId } = renderGlass({ glassStyle }, 'light')
    const glass = getByTestId('glass')
    expect(declared(glass, 'backdrop-filter')).toEqual([filter])
    expect(getComputedStyle(glass).backgroundColor.replaceAll(' ', '')).toBe(fill)
  }
)

test('reduced transparency draws the dark theme background', () => {
  env.reduced = true
  const { getByTestId } = renderGlass({ glassStyle: 'clear', tint: 'ink/80' }, 'dark')
  const glass = getByTestId('glass')
  expect(declared(glass, 'backdrop-filter')).toEqual([])
  expect(declared(glass, 'background-color')).toEqual(['var(--background)'])
  expect(themeColor(glass, '--background')).toBe('#392e50')
})

test('a light theme uses its custom solid surface when blur is unavailable', () => {
  env.blur = false
  const { getByTestId } = renderGlass(
    { glassStyle: 'clear', tint: 'color/50', surface: 'ink' },
    'light'
  )
  const glass = getByTestId('glass')
  expect(declared(glass, 'backdrop-filter')).toEqual([])
  expect(declared(glass, 'background-color')).toEqual(['var(--ink)'])
  expect(themeColor(glass, '--ink')).toBe('#141315')
})
