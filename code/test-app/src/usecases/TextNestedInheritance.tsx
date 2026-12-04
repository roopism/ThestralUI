import { Text as CoreText } from '@thestralui/core'
import { H1, styled, Text, YStack } from 'thestralui'

const Strong = styled(Text, { fontWeight: 'bold' })

export function TextNestedInheritance() {
  return (
    <YStack gap="2">
      <H1>Text inheritance</H1>
      <Text
        testID="parent-number-of-lines"
        numberOfLines={1}
        width={160}
        color="red-800 dark:red-300"
      >
        A long line with an embedded
        <Text testID="nested-in-number-of-lines" fontWeight="bold">
          run that exceeds the width
        </Text>
      </Text>
      <Text testID="parent-color" color="blue">
        Parent
        <Text testID="nested-color" fontWeight="bold">
          Themed child
        </Text>
      </Text>
      <Text testID="parent-core-color" color="blue">
        Parent
        <CoreText testID="nested-core-color" fontWeight="bold">
          Core child
        </CoreText>
      </Text>
      <Text testID="parent-whitespace" whiteSpace="nowrap" overflow="hidden" width={160}>
        No wrapping
        <Text testID="nested-whitespace" fontWeight="bold">
          Child continues
        </Text>
      </Text>
      <Text testID="parent-letter-spacing" letterSpacing={5}>
        Spacing
        <Text testID="nested-letter-spacing" fontWeight="bold">
          Child spacing
        </Text>
      </Text>
      <Text testID="parent-styled" color="green">
        Parent<Strong testID="nested-styled">Styled child</Strong>
      </Text>
      <Text testID="parent-override" color="purple">
        Parent
        <Text testID="nested-override" color="orange">
          Child override
        </Text>
      </Text>
    </YStack>
  )
}
