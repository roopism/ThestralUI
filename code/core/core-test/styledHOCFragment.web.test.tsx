process.env.THESTRALUI_TARGET = 'web'

import { getDefaultThestralUIConfig } from '@thestralui/config-default'
import { ThestralUIProvider, View, createStyledHOC, createThestralUI } from '@thestralui/core'
import { render } from '@testing-library/react'
import { expect, test, vi } from 'vitest'

const config = createThestralUI(getDefaultThestralUIConfig())
const Pair = createStyledHOC(View, () => (
  <>
    <View testID="first" />
    <View testID="second" />
  </>
))

test('a styled HOC that renders a Fragment passes no props to the Fragment', () => {
  const error = vi.spyOn(console, 'error').mockImplementation(() => {})
  try {
    const { getByTestId } = render(
      <ThestralUIProvider config={config} defaultTheme="light">
        <Pair theme="dark" />
      </ThestralUIProvider>
    )
    expect(getByTestId('first')).toBeTruthy()
    expect(getByTestId('second')).toBeTruthy()
    expect(error.mock.calls.filter((call) => String(call[0]).includes('React.Fragment'))).toEqual([])
  } finally {
    error.mockRestore()
  }
})
