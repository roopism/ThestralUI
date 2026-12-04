import { defaultConfig } from '@thestralui/config/v6'
import { createThestralUI, ThestralUIProvider, View } from '@thestralui/core'
import { Pressable } from 'react-native'
import TestRenderer, { act } from 'react-test-renderer'
import { expect, test, vi } from 'vitest'

const config = createThestralUI(defaultConfig)

test('recomputes each hit inset after layout and retains larger caller insets', async () => {
  const onLayout = vi.fn()
  let tree!: TestRenderer.ReactTestRenderer
  await act(async () => {
    tree = TestRenderer.create(
      <ThestralUIProvider config={config} defaultTheme="light">
        <View
          testID="target"
          onPress={() => {}}
          onLayout={onLayout}
          hitSlop={{ left: 16, right: 1, top: 2 }}
        />
      </ThestralUIProvider>
    )
  })
  const target = tree.root.find(
    (node) => typeof node.type === 'string' && node.props.testID === 'target'
  )
  const layout = (width: number, height: number) =>
    act(async () => target.props.onLayout({ nativeEvent: { layout: { width, height } } }))

  await layout(24, 40)
  expect(target.props.hitSlop).toEqual({ left: 16, right: 10, top: 2, bottom: 2 })
  await layout(64, 60)
  expect(target.props.hitSlop).toEqual({ left: 16, right: 1, top: 2, bottom: 0 })
  await layout(16, 16)
  expect(target.props.hitSlop).toEqual({ left: 16, right: 14, top: 14, bottom: 14 })
  expect(onLayout).toHaveBeenCalledTimes(3)
  await act(async () => tree.unmount())
})

test('a slotted native pressable keeps its larger edge and the measured minimum', async () => {
  let tree!: TestRenderer.ReactTestRenderer
  await act(async () => {
    tree = TestRenderer.create(
      <ThestralUIProvider config={config} defaultTheme="light">
        <View asChild onPress={() => {}} hitSlop={{ left: 18 }}>
          <Pressable testID="slotted" hitSlop={{ right: 21, top: 1 }} />
        </View>
      </ThestralUIProvider>
    )
  })
  const target = tree.root.find(
    (node) => typeof node.type === 'string' && node.props.testID === 'slotted'
  )
  await act(async () =>
    target.props.onLayout({ nativeEvent: { layout: { width: 16, height: 20 } } })
  )
  expect(target.props.hitSlop).toEqual({ left: 18, right: 21, top: 12, bottom: 12 })
  await act(async () => tree.unmount())
})
