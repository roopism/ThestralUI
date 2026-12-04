import { getDefaultThestralUIConfig } from '@thestralui/config-default'
import { createThestralUI, ThestralUIProvider } from '@thestralui/core'
import { DirectionProvider } from '@thestralui/use-direction'
import { useId } from 'react'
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
    RefreshControl: 'RefreshControl',
    Platform: { ...rn.Platform, OS: 'ios' },
    I18nManager: { ...rn.I18nManager, isRTL: true },
    Dimensions: {
      ...rn.Dimensions,
      get: () => ({ ...viewport, scale: 2, fontScale: 1 }),
    },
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

function Row({ item }: { item: string }) {
  const instance = useId()
  return (
    <View accessible={false} style={{ width: itemWidth }}>
      <Text accessible accessibilityLabel={item} testID={instance}>
        {item}
      </Text>
      <Pressable
        accessible
        accessibilityRole="button"
        accessibilityLabel={`Open ${item}`}
        onPress={() => press(item)}
      />
    </View>
  )
}

function contents(
  data: string[],
  layout: { horizontal?: boolean; dir?: 'ltr' | 'rtl' } = {
    horizontal: true,
    dir: 'rtl',
  },
  size = viewport
) {
  return (
    <ThestralUIProvider config={config} defaultTheme="light">
      <FastList
        data={data}
        {...layout}
        style={size}
        estimatedItemSize={itemWidth}
        getFixedItemSize={() => itemWidth}
        keyExtractor={(item) => item}
        ItemSeparatorComponent={Separator}
        renderItem={({ item }) => <Row item={item} />}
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
    )
      return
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

function cellPositions(axis: 'left' | 'top' = 'left') {
  return tree.root
    .findAll((node) => String(node.type) === 'Text')
    .map((label) => {
      for (let node = label.parent; node; node = node.parent) {
        if (String(node.type) !== 'View') continue
        const style = Object.assign({}, ...[node.props.style].flat(Infinity))
        if (style.position === 'absolute') return style[axis]
      }
      throw new Error(`Missing cell for ${label.props.accessibilityLabel}`)
    })
}

function labels() {
  return accessibleHosts().map((host) => host.props.accessibilityLabel)
}

function scrollView() {
  return tree.root.find((node) => String(node.type) === 'ScrollView')
}

function layout(size = viewport) {
  scrollView().props.onLayout?.({ nativeEvent: { layout: { x: 0, y: 0, ...size } } })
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

test.each([false, true])(
  'places the initial iOS RTL viewport at the first item (starts empty: %s)',
  async (startsEmpty) => {
    reader.enabled = true
    const scrollTo = vi.fn()
    let contentWidth = 0
    const scroller = {
      scrollTo,
      scrollToEnd: ({ animated }: { animated: boolean }) =>
        scrollTo({ animated, x: Math.max(0, contentWidth - viewport.width), y: 0 }),
      measure: (report: (...dimensions: number[]) => void) =>
        report(0, 0, viewport.width, viewport.height, 0, 0),
    }
    async function measureContent(width: number) {
      contentWidth = width
      await act(async () =>
        scrollView().props.onContentSizeChange(width, viewport.height)
      )
    }
    await act(async () => {
      tree = TestRenderer.create(contents(startsEmpty ? [] : items), {
        createNodeMock: ({ type }) => (type === 'ScrollView' ? scroller : null),
      })
    })
    await act(async () => layout())
    if (startsEmpty) {
      await measureContent(0)
      await act(async () => tree.update(contents(items)))
    }
    const width = items.length * itemWidth
    await measureContent(width)
    expect(scrollTo).toHaveBeenCalledWith({
      animated: false,
      x: width - viewport.width,
      y: 0,
    })
    scrollTo.mockClear()
    await act(async () => tree.update(contents([...items, 'New stop'])))
    await measureContent(width + itemWidth)
    expect(scrollTo).not.toHaveBeenCalled()
  }
)

test('exposes every RTL row and its action in data order after scrolling and reordering', async () => {
  await act(async () => {
    tree = TestRenderer.create(contents(items))
  })
  await act(async () => layout())

  const firstWindow = labels()
  expect(firstWindow).toContain(items[0])
  expect(firstWindow).not.toContain(items.at(-1))
  const rowInstances = () =>
    accessibleHosts()
      .filter((node) => node.type === 'Text')
      .map((node) => node.props.testID)
  const mounted = new Set(rowInstances())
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
  expect(rowInstances().some((id) => mounted.has(id))).toBe(true)

  const expected = (data: string[]) => data.flatMap((item) => [item, `Open ${item}`])
  await setReader(true)
  await act(async () => layout())
  expect(scrollView().props.style).toMatchObject({ direction: 'ltr' })
  expect(labels()).toEqual(expected(items))
  const groups = tree.root.findAll(
    (node) => String(node.type) === 'View' && node.props.style?.direction === 'rtl'
  )
  expect(groups).toHaveLength(items.length)
  for (const row of groups) {
    expect(row.props).toMatchObject({ accessible: false, collapsable: false })
  }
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
  const separators = tree.root.findAll(
    (node) => String(node.type) === 'View' && node.props.testID?.startsWith('separator-')
  )
  expect(separators.map((node) => node.props.testID)).toEqual(
    reordered.map((item) => `separator-${item}`)
  )
  await setReader(false)
  await act(async () => layout())
  expect(labels().length).toBeLessThan(reordered.length * 2)
})

test('installs a controlled refresh control on the native scroll view', async () => {
  const refresh = vi.fn()
  const contents = (refreshing: boolean) => (
    <ThestralUIProvider config={config} defaultTheme="light">
      <FastList
        data={items}
        renderItem={({ item }) => <Text>{item}</Text>}
        onRefresh={refresh}
        refreshing={refreshing}
      />
    </ThestralUIProvider>
  )
  await act(async () => {
    tree = TestRenderer.create(contents(false))
  })
  const control = scrollView().props.refreshControl
  expect(control.type).toBe('RefreshControl')
  expect(control.props.refreshing).toBe(false)
  control.props.onRefresh()
  expect(refresh).toHaveBeenCalledOnce()
  await act(async () => tree.update(contents(true)))
  expect(scrollView().props.refreshControl.props.refreshing).toBe(true)
})

test('updates mounted rows when the direction or scroll axis changes', async () => {
  const data = items.slice(0, 3)
  const square = { width: viewport.width, height: viewport.width }
  const expected = data.map((_, index) => index * itemWidth)
  const list = (horizontal: boolean, dir: 'ltr' | 'rtl') => (
    <DirectionProvider dir={dir}>
      {contents(data, { horizontal }, square)}
    </DirectionProvider>
  )
  async function update(horizontal: boolean, dir: 'ltr' | 'rtl') {
    await act(async () => tree.update(list(horizontal, dir)))
    await act(async () => layout(square))
  }
  await act(async () => {
    tree = TestRenderer.create(list(true, 'ltr'))
  })
  await act(async () => layout(square))
  expect(cellPositions()).toEqual(expected)
  await update(true, 'rtl')
  expect(cellPositions()).toEqual([...expected].reverse())
  expect(
    tree.root.findAll(
      (node) => String(node.type) === 'View' && node.props.style?.direction === 'rtl'
    )
  ).toHaveLength(data.length)
  await update(false, 'rtl')
  expect(cellPositions('top')).toEqual(expected)
  expect(scrollView().props.style).toMatchObject({ direction: 'rtl' })
  const first = accessibleHosts()[0].props.testID
  await update(false, 'ltr')
  expect(scrollView().props.style).toMatchObject({ direction: 'ltr' })
  expect(accessibleHosts()[0].props.testID).toBe(first)
})
