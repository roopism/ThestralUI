import { type ComponentRef, useRef, useState } from 'react'
import { Button, Input, Menu, YStack } from 'thestralui'

export function MenuItemFocusCase() {
  const existingField = useRef<ComponentRef<typeof Input>>(null)
  const [editing, startEditing] = useState(false)
  const actions = [
    { id: 'focus-input-item', name: 'Create note', select: () => startEditing(true) },
    {
      id: 'focus-existing-item',
      name: 'Edit title',
      select: () => existingField.current?.focus(),
    },
  ]
  return (
    <YStack gap="4" p="4">
      <Menu placement="bottom-start">
        <Menu.Trigger asChild>
          <Button testID="menu-trigger">Edit fields</Button>
        </Menu.Trigger>
        <Menu.Portal zIndex={100}>
          <Menu.Content
            testID="menu-content"
            p="2"
            minWidth={200}
            borderWidth={1}
            borderColor="border-color"
          >
            {actions.map(({ id, name, select }) => (
              <Menu.Item
                key={id}
                testID={id}
                textValue={name}
                onPress={select}
                px={8}
                py={6}
                bg="focus:background-hover"
              >
                <Menu.ItemTitle>{name}</Menu.ItemTitle>
              </Menu.Item>
            ))}
          </Menu.Content>
        </Menu.Portal>
      </Menu>
      {editing && (
        <Input testID="dynamic-input" aria-label="Note" placeholder="Note" autoFocus />
      )}
      <Input
        ref={existingField}
        testID="always-visible-input"
        aria-label="Title"
        placeholder="Title"
      />
    </YStack>
  )
}
