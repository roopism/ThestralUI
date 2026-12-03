import { Button, Menu, YStack } from 'thestralui'

export function MenuAsChildPositionCase() {
  return (
    <YStack p="4" gap="4">
      <Menu placement="bottom-start">
        <Menu.Trigger asChild>
          <Button testID="menu-trigger-button">Choose a location</Button>
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Content>
            <Menu.Item textValue="Archive">
              <Menu.ItemTitle>Archive</Menu.ItemTitle>
            </Menu.Item>
          </Menu.Content>
        </Menu.Portal>
      </Menu>
      <Button testID="reference-button">Compare position</Button>
    </YStack>
  )
}
