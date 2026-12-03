import { Checkbox, Label, Text, XStack } from 'thestralui'

export function CheckboxFixture() {
  return (
    <XStack gap="3" items="center">
      <Checkbox id="flag-record">
        <Checkbox.Indicator>
          <Text>✓</Text>
        </Checkbox.Indicator>
      </Checkbox>
      <Label htmlFor="flag-record">Flag record</Label>
    </XStack>
  )
}
