import { useState } from 'react'
import { Button, Paragraph, YStack } from 'thestralui'
import { Empty } from '@thestralui/empty'

export function EmptyDemo() {
  const [saved, setSaved] = useState(false)

  return saved ? (
    <YStack items="center" gap="3">
      <Paragraph>Cedar Loop</Paragraph>
      <Button onPress={() => setSaved(false)}>Remove trail</Button>
    </YStack>
  ) : (
    <Empty size="sm">
      <Empty.Icon>
        <Paragraph>☆</Paragraph>
      </Empty.Icon>
      <Empty.Title>No saved trails</Empty.Title>
      <Empty.Description>
        Save a trail to find it here for your next walk.
      </Empty.Description>
      <Empty.Actions>
        <Button onPress={() => setSaved(true)}>Save Cedar Loop</Button>
      </Empty.Actions>
    </Empty>
  )
}
