import { Adapt } from '@thestralui/adapt'
import { getDefaultThestralUIConfig } from '@thestralui/config-default'
import { ThestralUIProvider, createThestralUI } from '@thestralui/core'
import { PortalProvider } from '@thestralui/portal'
import { Select } from '@thestralui/select'
import { Sheet } from '@thestralui/sheet'
import TestRenderer, { act } from 'react-test-renderer'
import { describe, expect, test } from 'vitest'

const conf = createThestralUI(getDefaultThestralUIConfig())

async function renderSelect(element: React.ReactElement) {
  let rendered: TestRenderer.ReactTestRenderer | null = null

  await act(async () => {
    rendered = TestRenderer.create(
      <ThestralUIProvider config={conf} defaultTheme="light">
        <PortalProvider shouldAddRootHost>{element}</PortalProvider>
      </ThestralUIProvider>
    )
  })

  return rendered!
}

function hasDisplayNone(style: any) {
  if (!style) return false
  if (Array.isArray(style)) {
    return style.some(hasDisplayNone)
  }
  return style.display === 'none'
}

function isHidden(node: TestRenderer.ReactTestInstance) {
  let current: TestRenderer.ReactTestInstance | null = node
  while (current) {
    if (current.props.display === 'none' || hasDisplayNone(current.props.style)) {
      return true
    }
    current = current.parent
  }
  return false
}

function visibleTextExists(rendered: TestRenderer.ReactTestRenderer, text: string) {
  return (
    rendered.root.findAll((node) => {
      const children = node.props.children
      const hasText = Array.isArray(children)
        ? children.includes(text)
        : children === text
      return hasText && !isHidden(node)
    }).length > 0
  )
}

describe('Select native content', () => {
  test('does not render closed items through the native portal fallback', async () => {
    const rendered = await renderSelect(
      <Select value="">
        <Select.Trigger>
          <Select.Value placeholder="Search..." />
        </Select.Trigger>

        <Adapt when="sm">
          <Sheet>
            <Sheet.Container>
              <Sheet.Background />
              <Adapt.Contents />
            </Sheet.Container>
            <Sheet.Overlay />
          </Sheet>
        </Adapt>

        <Select.Content>
          <Select.Viewport>
            <Select.Item value="apple">
              <Select.ItemText>Apple</Select.ItemText>
            </Select.Item>
          </Select.Viewport>
        </Select.Content>
      </Select>
    )

    expect(visibleTextExists(rendered, 'Apple')).toBe(false)
  })

  test('renders the selected item label while closed', async () => {
    const rendered = await renderSelect(
      <Select value="apple">
        <Select.Trigger>
          <Select.Value placeholder="Search..." />
        </Select.Trigger>

        <Select.Content>
          <Select.Viewport>
            <Select.Item value="apple">
              <Select.ItemText>Apple</Select.ItemText>
            </Select.Item>
          </Select.Viewport>
        </Select.Content>
      </Select>
    )

    expect(visibleTextExists(rendered, 'Apple')).toBe(true)
    expect(visibleTextExists(rendered, 'apple')).toBe(false)
  })
})
