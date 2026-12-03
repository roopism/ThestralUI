import type { GetProps } from '@thestralui/web'
import { styled } from '@thestralui/web'

import { Square } from './Square'

export const Circle = styled(Square, {
  displayName: 'Circle',
  borderRadius: 100_000_000,
})

export type CircleProps = GetProps<typeof Circle>
