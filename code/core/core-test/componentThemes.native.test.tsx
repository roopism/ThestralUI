process.env.THESTRALUI_TARGET = 'native'

import { getDefaultThestralUIConfig } from '@thestralui/config-default'
import { ThestralUIProvider, View, createThestralUI, styled } from '@thestralui/core'
import { render } from '@testing-library/react-native'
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
