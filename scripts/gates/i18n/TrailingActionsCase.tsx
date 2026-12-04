import { useState } from 'react'
import { Button, Card, ListItem, Select, Tabs, Text, Toast, YStack, toast } from 'thestralui'

export const title = 'Review the trip plan with your team'
export const subtitle = 'See every place on the map'
export const region = 'The bay and the hills near the old port'

export default function TrailingActionsCase() {
  const [result, setResult] = useState('')
  return (
    <YStack gap="2">
      <ListItem
        testID="trip"
        title={title}
        subTitle={subtitle}
        iconAfter={() => <Button onPress={() => setResult('Edited')}>Edit</Button>}
      />
      <ListItem testID="composed">
        <ListItem.Text>Read the trip plan with the group</ListItem.Text>
        <Text>More</Text>
      </ListItem>
      <Card>
        <Card.Footer testID="footer">
          <Button onPress={() => setResult('Draft saved')}>Keep draft</Button>
          <Button onPress={() => setResult('Sent')}>Send plan</Button>
        </Card.Footer>
      </Card>
      <Tabs defaultValue="Trip plan">
        <Tabs.List testID="tabs">
          {['Trip plan', 'Saved', 'Nearby'].map((label) => (
            <Tabs.Tab key={label} value={label}>
              {label}
            </Tabs.Tab>
          ))}
        </Tabs.List>
      </Tabs>
      <Select defaultValue="bay">
        <Select.Trigger testID="trigger">
          <Select.Value testID="value" />
          <Select.Icon testID="chevron" />
        </Select.Trigger>
        <Select.Content>
          <Select.Viewport>
            <Select.Item value="bay" testID="option">
              <Select.ItemText>{region}</Select.ItemText>
              <Select.ItemIndicator testID="selected" />
            </Select.Item>
            <Select.Item value="lake">
              <Select.ItemText>The lake</Select.ItemText>
            </Select.Item>
          </Select.Viewport>
        </Select.Content>
      </Select>
      <Toast closeButton duration={Infinity} position="top-center">
        <Button
          onPress={() =>
            toast('Trip saved', {
              cancel: { label: 'Keep my draft', onClick: () => setResult('Kept') },
              action: { label: 'Send the trip plan', onClick: () => setResult('Shared') },
            })
          }
        >
          Show toast
        </Button>
        <Toast.Viewport portalToRoot={false}>
          <Toast.List />
        </Toast.Viewport>
      </Toast>
      <Text testID="result">{result}</Text>
    </YStack>
  )
}
