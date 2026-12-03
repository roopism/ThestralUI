import { Button, Menu } from 'thestralui'

export function MenuFixture() {
  return (
    <Menu>
      <Menu.Trigger asChild>
        <Button>Open</Button>
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Content bg="background" p="3">
          <Menu.Item key="inspect" textValue="Inspect record">
            <Menu.ItemTitle>Inspect record</Menu.ItemTitle>
          </Menu.Item>
        </Menu.Content>
      </Menu.Portal>
    </Menu>
  )
}
