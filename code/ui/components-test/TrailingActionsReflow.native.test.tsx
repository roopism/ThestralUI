import { defaultConfig } from '@thestralui/config/v6'
import { createThestralUI, ThestralUIProvider } from '@thestralui/core'
import { createContext, useContext, type ReactElement } from 'react'
import TestRenderer, { act, type ReactTestInstance } from 'react-test-renderer'
import { Adapt, Button, Card, ListItem, Select, Tabs, Toast, toast } from 'thestralui'
import { afterEach, expect, test, vi } from 'vitest'

// React Native's iOS multiplier for UIContentSizeCategoryAccessibilityExtraExtraExtraLarge.
const ax5 = 3.571
const fontScale = createContext(1)
vi.mock('react-native', async (load) => {
  const rn = await load<typeof import('react-native')>()
  return {
    ...rn,
    useWindowDimensions: () => ({
      width: 320,
      height: 800,
      scale: 2,
      fontScale: useContext(fontScale),
    }),
  }
})

const config = createThestralUI(defaultConfig)
let tree: TestRenderer.ReactTestRenderer

afterEach(async () => {
  await act(async () => tree?.unmount())
})

async function mount(children: ReactElement) {
  const screen = (scale: number) => (
    <fontScale.Provider value={scale}>
      <ThestralUIProvider config={config} defaultTheme="light">
        {children}
      </ThestralUIProvider>
    </fontScale.Provider>
  )
  await act(async () => {
    tree = TestRenderer.create(screen(1))
  })
  return (scale: number) => act(async () => tree.update(screen(scale)))
}

function host(id: string) {
  return tree.root.find(
    (node) => typeof node.type === 'string' && node.props.testID === id
  )
}

function label(text: string) {
  return tree.root.find((node) => node.type === 'Text' && node.props.children === text)
}

function parentHost(node: ReactTestInstance) {
  let parent = node.parent
  while (parent && typeof parent.type !== 'string') parent = parent.parent
  if (!parent) throw Error('Missing parent host')
  return parent
}

function style(node: ReactTestInstance) {
  return Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))
}

test('list and footer actions stack at AX5 while labels and explicit sizing survive the change', async () => {
  const setScale = await mount(
    <>
      <ListItem
        testID="list"
        title="Review the trip plan"
        subTitle="Check every stop"
        iconAfter={() => <Button>Change plan</Button>}
      />
      <ListItem testID="composed">
        <ListItem.Text>Read the trip plan</ListItem.Text>
        <ListItem.Text ellipsis>Keep compact</ListItem.Text>
      </ListItem>
      <Card>
        <Card.Footer testID="footer">
          <Button>Save draft</Button>
          <Button>Send plan</Button>
        </Card.Footer>
        <Card.Footer testID="fixed" flexDirection="row" height={68} />
      </Card>
    </>
  )
  for (const scale of [1, ax5, 1]) {
    await setScale(scale)
    const enlarged = scale === ax5
    for (const id of ['list', 'composed', 'footer']) {
      expect(style(host(id)).flexDirection, id).toBe(enlarged ? 'column' : 'row')
    }
    for (const text of [
      'Review the trip plan',
      'Check every stop',
      'Read the trip plan',
    ]) {
      expect(label(text).props.numberOfLines, text).toBe(enlarged ? undefined : 1)
    }
    expect(label('Keep compact').props.numberOfLines).toBe(1)
    expect(style(host('fixed'))).toMatchObject({ height: 68, flexDirection: 'row' })
    for (const text of ['Change plan', 'Save draft', 'Send plan']) {
      expect(parentHost(label(text)).props.role).toBe('button')
    }
  }
})

test('custom Select shows the whole selected value and option and preserves explicit truncation', async () => {
  const setScale = await mount(
    <Select open value="bay">
      <Select.Trigger testID="trigger">
        <Select.Value testID="value" />
        <Select.Icon testID="chevron" />
      </Select.Trigger>
      <Adapt when>
        <Adapt.Contents />
      </Adapt>
      <Select.Content>
        <Select.Viewport>
          <Select.Item value="bay">
            <Select.ItemText testID="option">The bay and the old port</Select.ItemText>
            <Select.ItemIndicator testID="check" />
          </Select.Item>
          <Select.Item value="city">
            <Select.ItemText testID="compact" ellipsis>
              City limits
            </Select.ItemText>
          </Select.Item>
        </Select.Viewport>
      </Select.Content>
    </Select>
  )
  for (const scale of [1, ax5, 1]) {
    await setScale(scale)
    for (const id of ['value', 'option']) {
      expect(host(id).props.children).toBe('The bay and the old port')
      expect(host(id).props.numberOfLines, id).toBe(scale === ax5 ? undefined : 1)
    }
    expect(host('compact').props.numberOfLines).toBe(1)
    expect(host('chevron')).toBeDefined()
    expect(host('check')).toBeDefined()
  }
})

test('horizontal tabs wrap at AX5 while vertical tabs and caller dimensions stay intact', async () => {
  const setScale = await mount(
    <>
      <Tabs defaultValue="plan">
        <Tabs.List testID="tabs">
          <Tabs.Tab testID="plan" value="plan">
            Trip plan
          </Tabs.Tab>
          <Tabs.Tab testID="draft" maxWidth={160} value="draft">
            Draft itinerary
          </Tabs.Tab>
        </Tabs.List>
      </Tabs>
      <Tabs orientation="vertical" defaultValue="map">
        <Tabs.List testID="vertical">
          <Tabs.Tab value="map">Map</Tabs.Tab>
        </Tabs.List>
      </Tabs>
    </>
  )
  for (const scale of [1, ax5, 1]) {
    await setScale(scale)
    expect(style(host('tabs')).flexWrap === 'wrap').toBe(scale === ax5)
    expect(style(host('vertical')).flexWrap).not.toBe('wrap')
    expect(style(host('draft')).maxWidth).toBe(160)
    if (scale === ax5) {
      expect(style(host('plan'))).toMatchObject({ flexBasis: 'auto', maxWidth: '100%' })
      expect(style(label('Trip plan')).flexShrink).toBe(1)
    }
  }
})

test('expanded toast offsets follow measured AX5 content and both action labels can grow', async () => {
  const setScale = await mount(
    <Toast
      toasterId="reflow"
      expand
      reducedMotion
      closeButton
      duration={Infinity}
      gap={8}
      toastHeight={56}
      position="top-center"
    >
      <Toast.Viewport portalToRoot={false}>
        <Toast.List />
      </Toast.Viewport>
    </Toast>
  )
  await act(async () => {
    toast('Last in stack', { toasterId: 'reflow' })
    toast('Middle of stack', { toasterId: 'reflow' })
    toast('Front of stack', {
      toasterId: 'reflow',
      action: { label: 'Send the trip plan' },
      cancel: { label: 'Keep my draft' },
    })
  })
  const card = (title: string) => {
    let node = label(title)
    while (node.props.role !== 'status') node = parentHost(node)
    return node
  }
  const offset = (title: string) => {
    let node = parentHost(card(title))
    while (style(node).position !== 'absolute') node = parentHost(node)
    return style(node).transform.find(
      (entry: { translateY?: number }) => entry.translateY !== undefined
    ).translateY
  }
  for (const scale of [1, ax5, 1]) {
    await setScale(scale)
    const enlarged = scale === ax5
    const action = parentHost(label('Send the trip plan'))
    const cancel = parentHost(label('Keep my draft'))
    expect(parentHost(action)).toBe(parentHost(cancel))
    expect(style(parentHost(action)).flexDirection).toBe(enlarged ? 'column' : 'row')
    if (enlarged) {
      for (const button of [action, cancel]) expect(style(button).height).toBeUndefined()
    }
    await act(async () => {
      card('Front of stack').props.onLayout({ nativeEvent: { layout: { height: 190 } } })
      card('Middle of stack').props.onLayout({ nativeEvent: { layout: { height: 230 } } })
    })
    expect(offset('Middle of stack')).toBe(enlarged ? 198 : 64)
    expect(offset('Last in stack')).toBe(enlarged ? 436 : 128)
  }
})
