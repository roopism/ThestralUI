import { defaultConfig } from '@thestralui/config/v6'
import { createThestralUI, ThestralUIProvider } from '@thestralui/core'
import TestRenderer, { act } from 'react-test-renderer'
import {
  Button,
  Checkbox,
  ListItem,
  RadioGroup,
  Select,
  Switch,
  Tabs,
  Text,
  ToggleGroup,
} from 'thestralui'
import { expect, test } from 'vitest'

const config = createThestralUI(defaultConfig)
const sizes = [undefined, 'xs', 'sm', 'md', 'lg', 'xl'] as const

test.each(sizes)(
  'applies the minimum to measured press hosts at size %s',
  async (size) => {
    let tree!: TestRenderer.ReactTestRenderer
    await act(async () => {
      tree = TestRenderer.create(
        <ThestralUIProvider config={config} defaultTheme="light">
          <Button size={size} testID="button">
            <Text>Save</Text>
          </Button>
          <Checkbox size={size} testID="check" aria-label="Include" />
          <Switch size={size} testID="switch" aria-label="Notify" />
          <RadioGroup value="a">
            <RadioGroup.Item value="a" size={size} testID="radio" aria-label="Walk" />
          </RadioGroup>
          <Tabs size={size} defaultValue="a">
            <Tabs.List>
              <Tabs.Tab value="a" testID="tab">
                <Text>Details</Text>
              </Tabs.Tab>
            </Tabs.List>
          </Tabs>
          <ToggleGroup type="single">
            <ToggleGroup.Item value="a" size={size} testID="toggle" aria-label="Star" />
          </ToggleGroup>
          <Select size={size}>
            <Select.Trigger testID="select" aria-label="Route" />
          </Select>
          <ListItem size={size} testID="item" title="Map" onPress={() => {}} />
        </ThestralUIProvider>
      )
    })
    try {
      for (const id of [
        'button',
        'check',
        'switch',
        'radio',
        'tab',
        'toggle',
        'select',
        'item',
      ]) {
        const host = tree.root.find(
          (node) => typeof node.type === 'string' && node.props.testID === id
        )
        const width = id === 'tab' ? 64 : 18
        const height = id === 'tab' ? 40 : 16
        await act(async () =>
          host.props.onLayout({ nativeEvent: { layout: { x: 0, y: 0, width, height } } })
        )
        const slop = host.props.hitSlop
        const edge = (side: string) =>
          typeof slop === 'number' ? slop : (slop?.[side] ?? 0)
        expect(width + edge('left') + edge('right'), id).toBeGreaterThanOrEqual(44)
        expect(height + edge('top') + edge('bottom'), id).toBeGreaterThanOrEqual(44)
      }
    } finally {
      await act(async () => tree.unmount())
    }
  }
)
