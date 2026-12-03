import { YStack } from 'thestralui'
import { LinearGradient } from 'thestralui/linear-gradient'

export function LinearGradientFixture() {
  return (
    <YStack gap="3">
      <LinearGradient width={180} height={54} colors={['#0e7490', '#5eead4']} />
      <LinearGradient
        width={180}
        height={54}
        colors={['#3730a3', '#a5b4fc']}
        start={[0, 0]}
        end={[1, 0]}
      />
    </YStack>
  )
}
