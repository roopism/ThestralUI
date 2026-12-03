import { Label, RadioGroup, XStack } from 'thestralui'

export function RadioGroupFixture() {
  return (
    <RadioGroup aria-label="Update interval" defaultValue="hourly">
      {['daily', 'hourly'].map((period) => (
        <XStack key={period} items="center" gap="2">
          <RadioGroup.Item id={period} value={period} aria-label={period}>
            <RadioGroup.Indicator />
          </RadioGroup.Item>
          <Label htmlFor={period}>{period}</Label>
        </XStack>
      ))}
    </RadioGroup>
  )
}
