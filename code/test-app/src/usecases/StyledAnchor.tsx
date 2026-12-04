import { Anchor, YStack, styled } from 'thestralui'

const destination = 'https://github.com/roopism/thestralUI'
const StyleOnly = styled(Anchor, { color: 'red' })
const WithTarget = styled(Anchor, { target: '_blank' })

export function StyledAnchor() {
  return (
    <YStack gap="2">
      <WithTarget href={destination} testID="test-anchor2" rel="noopener noreferrer">
        Configured target
      </WithTarget>
      <StyleOnly
        href={destination}
        target="_blank"
        testID="test-anchor"
        rel="noopener noreferrer"
      >
        Explicit target
      </StyleOnly>
    </YStack>
  )
}
