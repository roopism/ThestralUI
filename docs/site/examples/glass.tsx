import { Paragraph, XStack } from 'thestralui'
import { Glass } from 'thestralui/glass'
import { LinearGradient } from 'thestralui/linear-gradient'

export const summary = 'Float a now-playing card and its controls over album art.'
export const variants =
  'glassStyle picks regular or clear glass. tint colors the material with a token, and Glass.Group lets nearby iOS 26 glass merge.'
export const accessibility =
  'Glass adds no role or accessible node of its own. Its children carry the names, and readers who reduce transparency get a solid surface.'

export default function Example() {
  return (
    <LinearGradient
      colors={['red-500', 'yellow-400', 'blue-600']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      rounded="6"
      p="5"
      gap="3"
    >
      <Glass rounded="6" p="4" gap="1">
        <Paragraph fontWeight="600">Now playing</Paragraph>
        <Paragraph>Harbor Lights · Side A</Paragraph>
      </Glass>
      <Glass.Group spacing="3">
        <XStack gap="2">
          <Glass glassStyle="clear" interactive rounded="10" px="4" py="2">
            <Paragraph>Previous</Paragraph>
          </Glass>
          <Glass glassStyle="clear" interactive rounded="10" px="4" py="2">
            <Paragraph>Next</Paragraph>
          </Glass>
        </XStack>
      </Glass.Group>
    </LinearGradient>
  )
}
