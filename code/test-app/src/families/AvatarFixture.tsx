import { TEST_IMAGE_WIDE } from '../usecases/testImage'
import { Avatar, XStack } from 'thestralui'

export function AvatarFixture() {
  return (
    <XStack gap="3">
      {['First profile', 'Second profile'].map((label, index) => (
        <Avatar key={label} size={index === 0 ? '24' : '20'} circular>
          <Avatar.Image src={TEST_IMAGE_WIDE} alt={label} />
          <Avatar.Fallback
            delay={index === 0 ? undefined : 600}
            backgroundColor="color-4"
          />
        </Avatar>
      ))}
    </XStack>
  )
}
