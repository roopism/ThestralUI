import React, { useState } from 'react'
import {
  ScrollView,
  Text,
  TextInput,
  useColorScheme,
  useWindowDimensions,
} from 'react-native'
import { Button, YStack } from 'thestralui'

export const workspaceDescription =
  'International product design and accessible mobile engineering working group'

export function W12Field() {
  return (
    <YStack padding="4">
      <Text nativeID="w12-field-label">Workspace name</Text>
      <TextInput
        testID="w12-field"
        accessibilityLabel="Workspace name"
        accessibilityLabelledBy="w12-field-label"
      />
    </YStack>
  )
}

export function W12Appearance() {
  const scheme = useColorScheme()
  const { fontScale } = useWindowDimensions()
  const [complete, setComplete] = useState(false)
  const [lines, setLines] = useState('')
  return (
    <ScrollView testID="w12-journey-scroll" contentContainerStyle={{ padding: 24 }}>
      <YStack gap="4">
        <Text testID="w12-appearance">{scheme}</Text>
        <Text testID="w12-scale">{String(fontScale)}</Text>
        <Text
          testID="w12-description"
          onTextLayout={(event) =>
            setLines(
              event.nativeEvent.lines
                .map((line) => line.text)
                .join('')
                .replace(/\s+/g, '')
            )
          }
        >
          {workspaceDescription}
        </Text>
        <Text testID="w12-layout">
          {lines === workspaceDescription.replace(/\s+/g, '')
            ? 'Complete description'
            : 'Incomplete description'}
        </Text>
        <Button testID="w12-confirm" onPress={() => setComplete(true)}>
          Confirm
        </Button>
        {complete && <Text testID="w12-confirmed">Confirmed</Text>}
      </YStack>
    </ScrollView>
  )
}
