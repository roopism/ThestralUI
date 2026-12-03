import { Button, YStack } from 'thestralui'

export function ButtonFixture() {
  return (
    <YStack gap="3">
      <Button variant="outlined">Outlined</Button>
      <Button disabled>Disabled</Button>
    </YStack>
  )
}
