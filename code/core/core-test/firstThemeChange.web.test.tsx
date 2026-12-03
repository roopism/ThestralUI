process.env.THESTRALUI_TARGET = 'web'

import { getDefaultThestralUIConfig } from '@thestralui/config-default'
import {
  ThestralUIProvider,
  View,
  createThestralUI,
  useThemeName,
} from '@thestralui/core'
import { render } from '@testing-library/react'
import { expect, test } from 'vitest'

const config = createThestralUI(getDefaultThestralUIConfig())

function ThemedInput() {
  return <input aria-label="Draft" data-theme={useThemeName()} />
}

test('the first theme prop preserves the focused input and its draft', () => {
  const child = <ThemedInput />
  const tree = (props: { theme?: 'dark' }) => (
    <ThestralUIProvider config={config} defaultTheme="light">
      <View {...props}>{child}</View>
    </ThestralUIProvider>
  )
  const { getByRole, rerender } = render(tree({}))
  const input = getByRole('textbox') as HTMLInputElement
  expect(input.dataset.theme).toBe('light')
  input.focus()
  input.value = 'in progress'

  rerender(tree({ theme: 'dark' }))
  expect(getByRole('textbox').dataset.theme).toBe('dark')
  expect(getByRole('textbox')).toBe(input)
  expect(document.activeElement).toBe(input)
  expect(input.value).toBe('in progress')
})
