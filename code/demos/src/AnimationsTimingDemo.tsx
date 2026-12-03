import { LogoIcon } from '@thestralui/logo'
import { Square } from 'thestralui'

export function AnimationsTimingDemo() {
  return (
    <Square
      bg="color-9"
      transition="100ms"
      rounded="9"
      scale="hover:1.2 press:0.9"
      boxShadow="0 4px 12px shadow-color"
      size={110}
    >
      <LogoIcon downscale={0.75} />
    </Square>
  )
}
