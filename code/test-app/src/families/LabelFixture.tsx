import { Input, Label, YStack } from 'thestralui'

export function LabelFixture() {
  return (
    <YStack gap="2">
      <Label htmlFor="entry-name">Name</Label>
      <Input id="entry-name" />
    </YStack>
  )
}
