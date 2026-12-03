process.env.THESTRALUI_TARGET = 'native'

import { getDefaultThestralUIConfig } from '@thestralui/config-default'
import { ThestralUIProvider, View, createThestralUI, styled } from '@thestralui/core'
import { render } from '@testing-library/react-native'
import { TextInput } from 'react-native'
import { expect, test } from 'vitest'

const config = createThestralUI(getDefaultThestralUIConfig('native'))

const Card = styled(View, {
  displayName: 'Card',
  backgroundColor: 'background',
})

test('styled display names do not resolve themes at runtime', () => {
  const tree = render(
    <ThestralUIProvider config={config} defaultTheme="dark">
      <Card />
    </ThestralUIProvider>
  )

  expect(tree.toJSON()).toMatchObject({
    props: {
      style: {
        backgroundColor: '#000',
      },
    },
  })
})

test('applying the first theme prop preserves the native input and themes its subtree', () => {
  const ui = (theme?: 'red') => (
    <ThestralUIProvider config={config} defaultTheme="dark">
      <View {...(theme ? { theme } : {})}>
        <Card testID="card">
          <TextInput testID="input" />
        </Card>
      </View>
    </ThestralUIProvider>
  )
  const { getByTestId, rerender } = render(ui())
  const input = getByTestId('input')
  expect(getByTestId('card').props.style.backgroundColor).toBe('#000')

  rerender(ui('red'))
  expect(getByTestId('card').props.style.backgroundColor).toBe('darkred')
  expect(getByTestId('input') === input).toBe(true)
})
