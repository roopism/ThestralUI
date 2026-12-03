import { ContextMenu, Text } from 'thestralui'

export function ContextMenuFixture() {
  return (
    <ContextMenu>
      <ContextMenu.Trigger padding="4">
        <Text>Context target</Text>
      </ContextMenu.Trigger>
      <ContextMenu.Portal>
        <ContextMenu.Content bg="background" p="3">
          <ContextMenu.Item key="inspect" textValue="Inspect record">
            <ContextMenu.ItemTitle>Inspect record</ContextMenu.ItemTitle>
          </ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu.Portal>
    </ContextMenu>
  )
}
