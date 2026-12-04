import { useState } from 'react'
import {
  Button,
  Checkbox,
  Input,
  ListItem,
  RadioGroup,
  Select,
  Slider,
  Surface,
  Switch,
  Tabs,
  Text,
  ToggleGroup,
  View,
  XStack,
  YStack,
} from 'thestralui'

const LeadingIcon = ({ color, size }: { color?: any; size?: number }) => (
  <View
    testID="button-skin-leading-icon"
    backgroundColor={color}
    borderRadius={1000}
    height={size}
    width={size}
  />
)

const TrailingIcon = ({ color, size }: { color?: any; size?: number }) => (
  <View
    testID="button-skin-trailing-icon"
    backgroundColor={color}
    borderRadius={1000}
    height={size}
    width={size}
  />
)

const CircleIcon = ({ color, size }: { color?: any; size?: number }) => (
  <View
    testID="button-skin-circle-icon"
    backgroundColor={color}
    borderRadius={1000}
    height={size}
    width={size}
  />
)

export const ButtonSkin = () => {
  const [presses, setPresses] = useState(0)
  const [nestedOuterPresses, setNestedOuterPresses] = useState(0)
  const [nestedInnerPresses, setNestedInnerPresses] = useState(0)

  return (
    <YStack gap="4" padding="4">
      <Text testID="button-skin-press-count">presses:{presses}</Text>

      <XStack flexWrap="wrap" gap="3" items="flex-start">
        <Button
          testID="button-skin-default"
          onPress={() => setPresses((value) => value + 1)}
        >
          Default
        </Button>

        <Button
          testID="button-skin-disabled"
          disabled
          onPress={() => setPresses((value) => value + 1)}
        >
          Disabled
        </Button>

        <Button testID="button-skin-leading" icon={LeadingIcon}>
          Leading icon
        </Button>

        <Button testID="button-skin-trailing" iconAfter={TrailingIcon}>
          Trailing icon
        </Button>

        <Button
          testID="button-skin-circular"
          aria-label="Circular button"
          circular
          icon={CircleIcon}
          size="lg"
        />

        <Button testID="button-skin-wide" size="lg" minWidth={180}>
          Custom wide size
        </Button>
      </XStack>

      <YStack testID="stroke-surface" bg="background" width={320} items="flex-start">
        <Button variant="soft" onPress={() => setPresses((value) => value + 1)}>
          Explore all
        </Button>
        <Button variant="soft" disabled>
          Unavailable
        </Button>
        <Button variant="outlined" disabled outlineWidth={1} outlineStyle="solid">
          Checkout
        </Button>
        <Checkbox disabled aria-label="Subscribe" />
        <Input disabled aria-label="Address" />
        <RadioGroup aria-label="Delivery">
          <RadioGroup.Item disabled value="pickup" aria-label="Pickup" />
        </RadioGroup>
        <ListItem disabled variant="outlined" testID="stroke-list-item">
          Details
        </ListItem>
        <Select defaultValue="North">
          <Select.Trigger disabled aria-label="Region">
            <Select.Value />
          </Select.Trigger>
        </Select>
        <Slider disabled defaultValue={[50]} aria-label="Volume">
          <Slider.Thumb aria-label="Volume" />
        </Slider>
        <ToggleGroup type="single" disabled>
          <ToggleGroup.Item value="pinned" aria-label="Pin" />
        </ToggleGroup>
        <Switch disabled borderWidth={1} aria-label="Updates">
          <Switch.Thumb />
        </Switch>
        <Tabs defaultValue="current">
          <Tabs.List aria-label="Bookings">
            <Tabs.Tab value="current">Current</Tabs.Tab>
            <Tabs.Tab value="upcoming" disabled borderWidth={1}>
              Upcoming
            </Tabs.Tab>
          </Tabs.List>
        </Tabs>
        <Surface outlined interactive aria-disabled testID="stroke-panel">
          <Text>Summary</Text>
        </Surface>
      </YStack>

      <Button testID="button-skin-wrapped">Wrapped string text</Button>

      <Button testID="button-skin-explicit">
        <Button.Text testID="button-skin-explicit-text">Explicit text part</Button.Text>
      </Button>

      <XStack gap="3">
        <Button testID="button-skin-nested-before">Before</Button>
        <Button
          testID="button-skin-nested-outer"
          variant="outlined"
          onPress={() => setNestedOuterPresses((value) => value + 1)}
        >
          Outer
          <Button
            testID="button-skin-nested-inner"
            size="sm"
            variant="quiet"
            onPress={() => setNestedInnerPresses((value) => value + 1)}
          >
            Inner
          </Button>
        </Button>
        <Button testID="button-skin-nested-after">After</Button>
      </XStack>
      <Text testID="button-skin-nested-outer-presses">outer:{nestedOuterPresses}</Text>
      <Text testID="button-skin-nested-inner-presses">inner:{nestedInnerPresses}</Text>
    </YStack>
  )
}
