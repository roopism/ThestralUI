import { useState } from 'react'
import { Button, Menu, Paragraph, YStack } from 'thestralui'

const inputs = [
  {
    id: 'keydown',
    handler: 'onKeyDown',
    readout: 'keydown-count',
    label: 'Keyboard event',
  },
  {
    id: 'legacy',
    handler: 'onKeydown',
    readout: 'legacy-keydown-count',
    label: 'Legacy keyboard event',
  },
  {
    id: 'press',
    handler: 'onPointerDown',
    readout: 'press-count',
    label: 'Pointer event',
  },
] as const

function CountedTrigger({ id, handler, readout, label }: (typeof inputs)[number]) {
  const [calls, setCalls] = useState(0)
  return (
    <>
      <Paragraph testID={readout}>{calls}</Paragraph>
      <Menu placement="bottom-start">
        <Menu.Trigger
          asChild
          {...{ [handler]: () => setCalls((previous) => previous + 1) }}
        >
          <Button testID={`${id}-trigger`}>{label}</Button>
        </Menu.Trigger>
        <Menu.Portal zIndex={100}>
          <Menu.Content testID={`${id}-content`} minWidth={200} p="2" borderWidth={1}>
            <Menu.Item testID={`${id}-item-1`} textValue="Apply" px={8} py={6}>
              <Menu.ItemTitle>Apply</Menu.ItemTitle>
            </Menu.Item>
          </Menu.Content>
        </Menu.Portal>
      </Menu>
    </>
  )
}

export function MenuTriggerHandlersCase() {
  return (
    <YStack gap="4" p="4">
      {inputs.map((input) => (
        <CountedTrigger key={input.id} {...input} />
      ))}
    </YStack>
  )
}
