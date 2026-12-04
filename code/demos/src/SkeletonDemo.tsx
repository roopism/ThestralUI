import { Skeleton } from '@thestralui/skeleton'
import { useState } from 'react'
import { Button, Paragraph, YStack } from 'thestralui'

export function SkeletonDemo() {
  const [loading, setLoading] = useState(true)

  return (
    <YStack width="100%" maxWidth={360} gap="4">
      {loading ? (
        <Skeleton shape="text" lines={3} size="4" aria-label="Loading article summary" />
      ) : (
        <Paragraph>
          At low tide, a footpath connects the island to the mainland. Walkers can cross
          the bay before the water returns.
        </Paragraph>
      )}
      <Button alignSelf="flex-start" onPress={() => setLoading(!loading)}>
        {loading ? 'Show summary' : 'Show placeholder'}
      </Button>
    </YStack>
  )
}
