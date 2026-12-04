import React, { useState } from 'react'
import {
  ScrollView,
  Text,
  TextInput,
  type TextProps,
  useColorScheme,
  useWindowDimensions,
} from 'react-native'
import { Button, ListItem, YStack } from 'thestralui'

export const workspaceDescription =
  'International product design and accessible mobile engineering working group'
const tripTitle = 'Review the trip plan with your team'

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
  const [wrappedTitle, setWrappedTitle] = useState(false)
  const [edited, setEdited] = useState(false)
  const titleProps: Pick<TextProps, 'testID' | 'onTextLayout'> = {
    testID: wrappedTitle ? 'w12-trip-wrapped' : 'w12-trip-title',
    onTextLayout: ({ nativeEvent: { lines } }) => {
      setWrappedTitle(
        lines.length > 1 && lines.map((line) => line.text.trim()).join(' ') === tripTitle
      )
    },
  }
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
        <ListItem
          testID="w12-trip"
          title={tripTitle}
          textProps={titleProps}
          iconAfter={
            <Button testID="w12-trip-action" size="sm" onPress={() => setEdited(true)}>
              Edit
            </Button>
          }
        />
        {edited && <Text testID="w12-trip-edited">Trip edited</Text>}
      </YStack>
    </ScrollView>
  )
}
