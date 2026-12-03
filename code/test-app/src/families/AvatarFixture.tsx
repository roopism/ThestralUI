import { TEST_IMAGE_WIDE } from '../usecases/testImage'
import { Avatar, XStack } from 'thestralui'

export function AvatarFixture() {
  return (
    <XStack gap="3">
      {['First profile', 'Second profile'].map((label) => (
        <Avatar key={label} size={64} circular>
          <Avatar.Image src={TEST_IMAGE_WIDE} alt={label} />
          <Avatar.Fallback backgroundColor="color-4" />
        </Avatar>
      ))}
    </XStack>
  )
}
