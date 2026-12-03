import { ThestralUIProvider, View, createThestralUI } from '@thestralui/core'
import { render } from '@testing-library/react-native'
import { describe, expect, test } from 'vitest'

import { getDefaultThestralUIConfig } from '../config-default'

const config = createThestralUI(getDefaultThestralUIConfig('native'))

// TODO since upgrade to react-native 76 this stopped working

describe('animation props', () => {
  test.skip(`renders with no props`, () => {
    const tree = render(
      <ThestralUIProvider config={config} defaultTheme="light">
        <View />
      </ThestralUIProvider>
    )

    expect(tree.toJSON()).toMatchInlineSnapshot('<View />')
  })

  // this looks wrong
  test.skip(`renders with animation props`, () => {
    const tree = render(
      <ThestralUIProvider config={config} defaultTheme="light">
        <View transition="quick" x={0} />
      </ThestralUIProvider>
    )

    expect(tree.toJSON()).toMatchInlineSnapshot(`
      <View
        style={
          {
            "transform": [
              {
                "translateX": 0,
              },
            ],
          }
        }
      />
    `)
  })
})
