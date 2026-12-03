import { Field, Input, YStack } from 'thestralui'
import { FixtureFieldInput } from '../usecases/FieldFixtureParts'

export function FieldFixture() {
  return (
    <YStack gap="3">
      <Field
        name="address"
        validationMode="onBlur"
        validate={(value) =>
          String(value).endsWith('@example.com')
            ? null
            : 'Expected the example.com domain'
        }
      >
        <Field.Label>Contact address</Field.Label>
        <FixtureFieldInput placeholder="Contact address" />
        <Field.Error />
      </Field>
      <Input aria-label="Next field" placeholder="Next field" />
    </YStack>
  )
}
