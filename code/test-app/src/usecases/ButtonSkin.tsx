import { useState } from 'react'
import { Text, View, XStack, YStack, type GetProps } from 'thestralui'
import { Button } from '../components/Button'

type MarkerProps = { color?: GetProps<typeof View>['backgroundColor']; size?: number }

function LeadingMark({ color, size }: MarkerProps) {
  return (
    <View
      testID="button-skin-leading-icon"
      borderRadius={0}
      backgroundColor={color}
      width={size}
      height={size}
    />
  )
}

function TrailingMark({ color, size }: MarkerProps) {
  return (
    <View
      testID="button-skin-trailing-icon"
      backgroundColor={color}
      width={size}
      height={size}
      borderRadius="1"
    />
  )
}

function RoundMark({ color, size }: MarkerProps) {
  return (
    <View
      testID="button-skin-circle-icon"
      backgroundColor={color}
      width={size}
      height={size}
      borderRadius={1000}
    />
  )
}

function Activation() {
  const [count, setCount] = useState(0)
  const increment = () => setCount((previous) => previous + 1)
  return (
    <>
      <Button testID="button-skin-default" onPress={increment}>
        Apply changes
      </Button>
      <Button testID="button-skin-disabled" onPress={increment} disabled>
        Unavailable
      </Button>
      <Text testID="button-skin-press-count">presses:{count}</Text>
    </>
  )
}

function ButtonParts() {
  return (
    <XStack flexWrap="wrap" gap="2">
      <Button icon={LeadingMark} testID="button-skin-leading">
        Leading icon
      </Button>
      <Button iconAfter={TrailingMark} testID="button-skin-trailing">
        Trailing icon
      </Button>
      <Button
        testID="button-skin-circular"
        aria-label="Mark reviewed"
        icon={RoundMark}
        circular
        size="lg"
      />
      <Button testID="button-skin-wide" size="lg" minWidth={180}>
        Wide action
      </Button>
      <Button testID="button-skin-wrapped">Wrapped string text</Button>
      <Button testID="button-skin-explicit">
        <Button.Text testID="button-skin-explicit-text">Explicit text part</Button.Text>
      </Button>
    </XStack>
  )
}

function NestedActivation() {
  const [parent, setParent] = useState(0)
  const [child, setChild] = useState(0)
  return (
    <>
      <XStack gap="2">
        <Button testID="button-skin-nested-before">Previous action</Button>
        <Button
          testID="button-skin-nested-outer"
          onPress={() => setParent((value) => value + 1)}
        >
          Record
          <Button
            testID="button-skin-nested-inner"
            onPress={() => setChild((value) => value + 1)}
          >
            Details
          </Button>
        </Button>
        <Button testID="button-skin-nested-after">Next action</Button>
      </XStack>
      <Text testID="button-skin-nested-inner-presses">inner:{child}</Text>
      <Text testID="button-skin-nested-outer-presses">outer:{parent}</Text>
    </>
  )
}

export function ButtonSkin() {
  return (
    <YStack gap="3">
      <Activation />
      <ButtonParts />
      <NestedActivation />
    </YStack>
  )
}
