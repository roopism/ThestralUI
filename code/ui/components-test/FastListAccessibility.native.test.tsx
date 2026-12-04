import { getDefaultThestralUIConfig } from '@thestralui/config-default'
import { createThestralUI, ThestralUIProvider } from '@thestralui/core'
import { Pressable, Text, View } from 'react-native'
import TestRenderer, { act } from 'react-test-renderer'
import { afterEach, expect, test, vi } from 'vitest'
import { FastList } from '../fast-list/src/FastList.native'

const { reader, viewport } = vi.hoisted(() => {
  vi.stubGlobal('nativeFabricUIManager', {})
  return {
    reader: { enabled: false, listeners: new Set<(enabled: boolean) => void>() },
    viewport: { width: 144, height: 60 },
  }
})

vi.mock('react-native', async (load) => {
  const rn = await load<typeof import('react-native')>()
  return {
    ...rn,
    unstable_batchedUpdates: (update: () => void) => update(),
    Platform: { ...rn.Platform, OS: 'ios' },
    I18nManager: { ...rn.I18nManager, isRTL: true },
    Dimensions: { ...rn.Dimensions, get: () => ({ ...viewport, scale: 2, fontScale: 1 }) },
    Animated: {
      ...rn.Animated,
      View: rn.View,
      ScrollView: rn.ScrollView,
      Value: class {
        constructor(public value: number) {}
        setValue(value: number) {
          this.value = value
        }
      },
    },
    StyleSheet: {
      ...rn.StyleSheet,
      flatten: (style: unknown) => Object.assign({}, ...[style].flat(Infinity)),
    },
    AccessibilityInfo: {
      ...rn.AccessibilityInfo,
      isScreenReaderEnabled: () => Promise.resolve(reader.enabled),
      addEventListener: (event: string, listener: (enabled: boolean) => void) => {
        if (event === 'screenReaderChanged') reader.listeners.add(listener)
        return { remove: () => reader.listeners.delete(listener) }
      },
    },
  }
})

const config = createThestralUI(getDefaultThestralUIConfig('native'))
const items = Array.from({ length: 48 }, (_, index) => `Row ${index + 1}`)
const itemWidth = 72
const press = vi.fn()
let tree: TestRenderer.ReactTestRenderer

function Separator({ leadingItem }: { leadingItem: string }) {
  return <View accessible={false} testID={`separator-${leadingItem}`} />
}

function contents(data: string[]) {
  return (
    <ThestralUIProvider config={config} defaultTheme="light">
      <FastList
        data={data}
        horizontal
        dir="rtl"
        style={viewport}
        estimatedItemSize={itemWidth}
        getFixedItemSize={() => itemWidth}
        keyExtractor={(item) => item}
        ItemSeparatorComponent={Separator}
        renderItem={({ item }) => (
          <View accessible={false} style={{ width: itemWidth }}>
            <Text accessible accessibilityLabel={item}>{item}</Text>
            <Pressable
              accessible
              accessibilityRole="button"
              accessibilityLabel={`Open ${item}`}
              onPress={() => press(item)}
            />
          </View>
        )}
      />
    </ThestralUIProvider>
  )
}

function accessibleHosts() {
  const hosts: TestRenderer.ReactTestRendererJSON[] = []
  function visit(node: TestRenderer.ReactTestRendererJSON | string | null) {
    if (!node || typeof node === 'string') return
    const { props } = node
    const style = Object.assign({}, ...[props.style].flat(Infinity))
    if (
      props.accessibilityElementsHidden ||
      props['aria-hidden'] ||
      props.importantForAccessibility === 'no-hide-descendants' ||
      style.opacity === 0 ||
      style.display === 'none'
    ) return
    if (props.accessible === true) {
      hosts.push(node)
      return
    }
    node.children?.forEach(visit)
  }
  const root = tree.toJSON()
  if (Array.isArray(root)) root.forEach(visit)
  else visit(root)
  return hosts
}

function cellPositions() {
  return tree.root.findAll((node) => String(node.type) === 'View')
    .map((node) => Object.assign({}, ...[node.props.style].flat(Infinity)))
    .filter((style) => style.position === 'absolute' && typeof style.left === 'number')
    .map((style) => style.left)
}

function labels() {
  return accessibleHosts().map((host) => host.props.accessibilityLabel)
}

function scrollView() {
  return tree.root.find((node) => String(node.type) === 'ScrollView')
}

function layout() {
  scrollView().props.onLayout?.({ nativeEvent: { layout: { x: 0, y: 0, ...viewport } } })
}

async function setReader(enabled: boolean) {
  await act(async () => {
    reader.enabled = enabled
    reader.listeners.forEach((listener) => listener(enabled))
  })
}

afterEach(async () => {
  await act(async () => tree?.unmount())
  reader.enabled = false
  reader.listeners.clear()
  press.mockClear()
})

test('exposes every RTL row and its action in data order after scrolling and reordering', async () => {
  await act(async () => {
    tree = TestRenderer.create(contents(items))
  })
  await act(async () => layout())

  const firstWindow = labels()
  expect(firstWindow).toContain(items[0])
  expect(firstWindow).not.toContain(items.at(-1))
  const contentWidth = items.length * itemWidth
  await act(async () => {
    scrollView().props.onScroll({
      nativeEvent: {
        contentOffset: { x: contentWidth - viewport.width - 24 * itemWidth, y: 0 },
        contentSize: { width: contentWidth, height: viewport.height },
        layoutMeasurement: viewport,
      },
    })
  })
  expect(labels()).toContain(items[24])
  expect(labels()).not.toContain(items[0])

  const expected = (data: string[]) => data.flatMap((item) => [item, `Open ${item}`])
  await setReader(true)
  await act(async () => layout())
  expect(scrollView().props.style).toMatchObject({ direction: 'ltr' })
  expect(labels()).toEqual(expected(items))
  expect(cellPositions()).toEqual(items.map((_, i) => (items.length - 1 - i) * itemWidth))

  const lastAction = accessibleHosts().at(-1)!
  expect(lastAction.props.accessibilityRole).toBe('button')
  lastAction.props.onPress()
  expect(press).toHaveBeenCalledWith(items.at(-1))

  const reordered = [...items].reverse()
  await act(async () => tree.update(contents(reordered)))
  expect(labels()).toEqual(expected(reordered))

  const extended = [...reordered, 'New stop']
  await act(async () => tree.update(contents(extended)))
  expect(labels()).toEqual(expected(extended))
  const separators = tree.root.findAll((node) =>
    String(node.type) === 'View' && node.props.testID?.startsWith('separator-')
  )
  expect(separators.map((node) => node.props.testID)).toEqual(
    reordered.map((item) => `separator-${item}`)
  )
  await setReader(false)
  await act(async () => layout())
  expect(labels().length).toBeLessThan(reordered.length * 2)
})
