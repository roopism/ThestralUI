process.env.THESTRALUI_TARGET = 'native'

import { getDefaultThestralUIConfig } from '@thestralui/config-default'
import { ThestralUIProvider, _withStableStyle, createThestralUI } from '@thestralui/core'
import { render } from '@testing-library/react-native'
import { View } from 'react-native'
import { describe, expect, test, vi } from 'vitest'

const defaultConfig = getDefaultThestralUIConfig('native')
const config = createThestralUI({
  ...defaultConfig,
  settings: {
    ...defaultConfig.settings,
    mediaQueryDefaultActive: {
      xs: true,
      gtLg: false,
    },
  },
})

describe('_withStableStyle', () => {
  test('renders correctly with ThestralUIProvider', () => {
    const Wrapped = _withStableStyle(
      View,
      (theme) => [
        { width: 100, height: 100, backgroundColor: theme.background?.get?.() ?? 'red' },
      ],
      true
    )

    const tree = render(
      <ThestralUIProvider defaultTheme="light" config={config}>
        <Wrapped />
      </ThestralUIProvider>
    )

    expect(tree.toJSON()).toBeTruthy()
  })

  test('does not crash without ThestralUIProvider (graceful fallback)', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})

    const Wrapped = _withStableStyle(
      View,
      (theme) => [{ width: 50, height: 50, backgroundColor: theme.background?.get() }],
      true
    )

    expect(() => {
      render(<Wrapped />)
    }).not.toThrow()

    warnSpy.mockRestore()
  })

  test('theme values resolve correctly under ThestralUIProvider', () => {
    let resolvedBg: any = null

    const Wrapped = _withStableStyle(
      View,
      (theme) => {
        resolvedBg = theme.background?.get?.()
        return [{ backgroundColor: resolvedBg }]
      },
      true
    )

    render(
      <ThestralUIProvider defaultTheme="light" config={config}>
        <Wrapped />
      </ThestralUIProvider>
    )

    expect(resolvedBg).toBeTruthy()
  })

  test('expressions are passed through correctly', () => {
    let receivedExpressions: any[] = []

    const Wrapped = _withStableStyle(View, (_theme, expressions) => {
      receivedExpressions = expressions
      return [expressions[0] ? { backgroundColor: 'red' } : { backgroundColor: 'blue' }]
    })

    render(
      <ThestralUIProvider defaultTheme="light" config={config}>
        <Wrapped _expressions={[true, false, 42]} />
      </ThestralUIProvider>
    )

    expect(receivedExpressions).toEqual([true, false, 42])
  })

  test('media expressions require both the media query and runtime condition', () => {
    let receivedExpressions: any[] = []

    const Wrapped = _withStableStyle(
      View,
      (_theme, expressions) => {
        receivedExpressions = expressions
        return []
      },
      false,
      true
    )

    render(
      <ThestralUIProvider defaultTheme="light" config={config}>
        <Wrapped
          // the native setup deletes IS_STATIC, so the media listeners run and
          // the 1024x768 test window decides: lg is active, gtLg is not
          _expressions={[
            ['gtLg', true],
            ['lg', true],
            ['lg', false],
          ]}
        />
      </ThestralUIProvider>
    )

    expect(receivedExpressions).toEqual([false, true, false])
  })
})
