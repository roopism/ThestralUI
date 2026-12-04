import { getDefaultThestralUIConfig } from '@thestralui/config-default'
import {
  createThestralUI,
  installThestralUIConfig,
  ThestralUIProvider,
} from '@thestralui/core'
import { DirectionProvider } from '@thestralui/use-direction'
import { createElement } from 'react'
import TestRenderer, { act } from 'react-test-renderer'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { FastList } from '../fast-list/src/FastList.native'

const reader = vi.hoisted(() => ({
  enabled: false,
  listener: undefined as ((enabled: boolean) => void) | undefined,
  remove: vi.fn(),
}))

vi.mock('@legendapp/list/react-native', () => ({
  useIsLastItem: () => false,
  LegendList: (props: {
    ItemSeparatorComponent?: React.ComponentType<{ leadingItem: string }>
    data: string[]
    renderItem: (info: { item: string; index: number }) => React.ReactNode
  }) =>
    createElement(
      'LegendList',
      props,
      props.renderItem({ item: props.data[0], index: 0 }),
      props.ItemSeparatorComponent
        ? createElement(props.ItemSeparatorComponent, { leadingItem: 'first' })
        : null
    ),
}))
vi.mock('react-native', async (load) => {
  const rn = await load<typeof import('react-native')>()
  return {
    ...rn,
    I18nManager: { ...rn.I18nManager, isRTL: true },
    AccessibilityInfo: {
      ...rn.AccessibilityInfo,
      isScreenReaderEnabled: () => Promise.resolve(reader.enabled),
      addEventListener: (event: string, listener: (enabled: boolean) => void) => {
        if (event === 'screenReaderChanged') reader.listener = listener
        return { remove: reader.remove }
      },
    },
  }
})

const base = getDefaultThestralUIConfig('native')
const config = createThestralUI({
  ...base,
  tokens: {
    ...base.tokens,
    size: { ...base.tokens.size, 4: { ...base.tokens.size[4], val: 61 } },
  },
  themes: {
    ...base.themes,
    light: { ...base.themes.light, borderColor: '#1a2b3c' },
    dark: { ...base.themes.dark, borderColor: '#aabbcc' },
  },
})
const data = ['first', 'second', 'third']
const rows = { data, renderItem: ({ item }: { item: string }) => item }
let tree: TestRenderer.ReactTestRenderer | undefined

async function render(
  element: React.ReactElement,
  theme = 'light',
  activeConfig: React.ComponentProps<typeof ThestralUIProvider>['config'] = config
) {
  const contents = (
    <ThestralUIProvider config={activeConfig} defaultTheme={theme}>
      {element}
    </ThestralUIProvider>
  )
  await act(async () => {
    if (tree) tree.update(contents)
    else tree = TestRenderer.create(contents)
  })
  return tree!.root.find((node) => String(node.type) === 'LegendList').props
}

beforeEach(() => {
  reader.enabled = false
  reader.listener = undefined
  reader.remove.mockClear()
})

afterEach(async () => {
  await act(async () => tree?.unmount())
  tree = undefined
})

function separatorStyle() {
  const node = tree!.root.find(
    (node) =>
      String(node.type) === 'View' &&
      node.props.accessible === false &&
      [node.props.style].flat(Infinity).some((style) => style?.backgroundColor)
  )
  return Object.assign({}, ...[node.props.style].flat(Infinity))
}

test('resolves sizing, separators and indicators through the active theme', async () => {
  const list = await render(<FastList {...rows} />)
  expect(list.recycleItems).toBe(true)
  expect(list.estimatedItemSize).toBe(61)
  expect(list.ItemSeparatorComponent).toEqual(expect.any(Function))
  expect(list.indicatorStyle).toBe('black')
  expect(separatorStyle()).toMatchObject({
    height: 1,
    backgroundColor: '#1a2b3c',
  })
  const dark = await render(<FastList {...rows} horizontal />, 'dark')
  expect(dark.indicatorStyle).toBe('white')
  expect(separatorStyle()).toMatchObject({
    width: 1,
    backgroundColor: '#aabbcc',
  })
})

test('uses the configured border width token on each axis', async () => {
  const wide = createThestralUI({
    ...base,
    tokens: { ...base.tokens, borderWidth: { 1: 3 } },
  })
  try {
    await render(<FastList {...rows} />, 'light', wide)
    expect(separatorStyle().height).toBe(3)
    await render(<FastList {...rows} horizontal />, 'light', wide)
    expect(separatorStyle().width).toBe(3)
  } finally {
    installThestralUIConfig(config)
  }
})

test('forwards caller sizing, separator, indicator and refresh choices', async () => {
  const refresh = vi.fn()
  const separator = () => null
  const fixedSize = () => 48
  const list = await render(
    <FastList
      {...rows}
      estimatedItemSize={46}
      getFixedItemSize={fixedSize}
      ItemSeparatorComponent={separator}
      indicatorStyle="white"
      onRefresh={refresh}
      refreshing
    />
  )
  expect(list).toMatchObject({
    estimatedItemSize: 46,
    getFixedItemSize: fixedSize,
    ItemSeparatorComponent: separator,
    indicatorStyle: 'white',
    refreshing: true,
  })
  list.onRefresh()
  expect(refresh).toHaveBeenCalledOnce()
})

test('uses the native RTL direction while preserving data order and accepts a local direction', async () => {
  const system = await render(<FastList {...rows} horizontal />)
  expect(system.rtl).toBe(true)
  expect(system.data).toBe(data)
  expect(system.inverted).toBeFalsy()
  const local = await render(<FastList {...rows} horizontal dir="ltr" />)
  expect(local.rtl).toBe(false)
  expect(local.data).toBe(data)
  const inherited = await render(
    <DirectionProvider dir="ltr">
      <FastList {...rows} horizontal />
    </DirectionProvider>
  )
  expect(inherited.rtl).toBe(false)
  const override = await render(
    <DirectionProvider dir="ltr">
      <FastList {...rows} horizontal dir="rtl" />
    </DirectionProvider>
  )
  expect(override.rtl).toBe(true)
})

test('keeps every horizontal item mounted while the screen reader is active', async () => {
  reader.enabled = true
  let list = await render(<FastList {...rows} horizontal />)
  expect(list.alwaysRender.top).toBe(data.length)
  expect(list.recycleItems).toBe(false)
  expect(list.data).toBe(data)

  await act(async () => reader.listener!(false))
  list = tree!.root.find((node) => String(node.type) === 'LegendList').props
  expect(list.alwaysRender?.top).toBeUndefined()
  expect(list.recycleItems).toBe(true)

  await act(async () => reader.listener!(true))
  const more = [...data, 'fourth']
  list = await render(<FastList {...rows} data={more} horizontal />)
  expect(list.alwaysRender.top).toBe(more.length)
  expect(list.recycleItems).toBe(false)
  expect(list.data).toBe(more)
  await act(async () => tree!.unmount())
  tree = undefined
  expect(reader.remove).toHaveBeenCalled()
})
