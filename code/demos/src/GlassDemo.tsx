import { Paragraph, XStack } from 'thestralui'
import { Glass, GlassGroup } from '@thestralui/glass'
import { LinearGradient } from '@thestralui/linear-gradient'

export function GlassDemo() {
  return (
    <LinearGradient
      colors={['red-500', 'yellow-400', 'blue-600']}
      start={[0, 0]}
      end={[1, 1]}
      rounded="6"
      p="5"
      gap="4"
    >
      <Glass rounded="6" p="4" gap="1">
        <Paragraph fontWeight="600">Regular glass</Paragraph>
        <Paragraph>Frosted over the backdrop</Paragraph>
      </Glass>
      <GlassGroup spacing="4">
        <XStack gap="3">
          <Glass glassStyle="clear" interactive rounded="10" px="4" py="2">
            <Paragraph>Clear</Paragraph>
          </Glass>
          <Glass
            glassStyle="clear"
            tint="blue-600/40"
            interactive
            rounded="10"
            px="4"
            py="2"
          >
            <Paragraph>Tinted</Paragraph>
          </Glass>
        </XStack>
      </GlassGroup>
    </LinearGradient>
  )
}
