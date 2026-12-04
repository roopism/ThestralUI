import { AspectRatio } from '@thestralui/aspect-ratio'
import { Image, YStack } from 'thestralui'

const trailMap =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAMCAMAAABcOc2zAAAAD1BMVEXt68ihv5CBo4BMg6XJjlrPE7HmAAAAQklEQVR42l2OAQ4AIAgCFfn/m4u0snBz46aomeTu1uSpTjBLBOgj8gUi1IEPaOES3sSEC+0g1NQTTQrgfEPW9e5TAzefAJ6LUKWXAAAAAElFTkSuQmCC'

export function AspectRatioDemo() {
  return (
    <YStack testID="aspect-ratio-container" w="100%" maxW={320}>
      <AspectRatio testID="aspect-ratio-demo" ratio={16 / 9}>
        <Image
          src={trailMap}
          alt="Trail crossing a stream between patches of woodland"
          width="100%"
          height="100%"
          objectFit="cover"
        />
      </AspectRatio>
    </YStack>
  )
}
