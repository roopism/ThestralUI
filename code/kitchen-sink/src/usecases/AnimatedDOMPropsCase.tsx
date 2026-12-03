import { YStack } from 'thestralui'

export function AnimatedDOMPropsCase() {
  return (
    <YStack
      testID="animated-dom-props"
      nativeID="animated-dom-props-native"
      transition="200ms"
      bg="color-1"
      p="4"
    />
  )
}
