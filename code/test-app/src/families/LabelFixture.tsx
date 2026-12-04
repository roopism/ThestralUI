import { Input, Label, Switch, YStack } from 'thestralui'

export function LabelFixture() {
  return (
    <YStack gap="2">
      <Label htmlFor="entry-name">Name</Label>
      <Input id="entry-name" />
      <Label htmlFor="entry-notify">Notify on review</Label>
      <Switch id="entry-notify">
        <Switch.Thumb transition="quickest" />
      </Switch>
    </YStack>
  )
}
