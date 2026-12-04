import { defaultConfig } from '@thestralui/config/v6'
import { createThestralUI, ThestralUIProvider } from '@thestralui/core'
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer'
import { Button, Text, View } from 'thestralui'
import { expect, test } from 'vitest'

const config = createThestralUI(defaultConfig)
// Use the same native host implementation as the built native-test entry.
const { Text: NativeText }: typeof import('react-native') = require('react-native')

test('a native press host owns the current visible label and preserves explicit names', async () => {
  const render = (count: number, name?: string) => (
    <ThestralUIProvider config={config} defaultTheme="light">
      <Button testID="trips" onPress={() => {}} aria-label={name}>
        <View aria-hidden>
          <Text>Star</Text>
        </View>
        <NativeText style={[{ display: 'flex' }, [{ display: 'none' }]]}>
          Hidden trip
        </NativeText>
        <Text>
          Trips (<NativeText>{count}</NativeText>)
        </Text>
      </Button>
    </ThestralUIProvider>
  )
  let tree!: ReactTestRenderer
  const host = () =>
    tree.root.find(
      (node) => typeof node.type === 'string' && node.props.testID === 'trips'
    )
  try {
    await act(async () => {
      tree = TestRenderer.create(render(0))
    })
    expect(host().props).toMatchObject({
      accessible: true,
      accessibilityLabel: 'Trips (0)',
    })
    await act(async () => tree.update(render(12)))
    expect(host().props.accessibilityLabel).toBe('Trips (12)')
    await act(async () => tree.update(render(12, '  ')))
    expect(host().props.accessibilityLabel).toBe('Trips (12)')
    await act(async () => tree.update(render(12, 'All trips')))
    expect(host().props.accessibilityLabel).toBe('All trips')
  } finally {
    await act(async () => tree?.unmount())
  }
})
