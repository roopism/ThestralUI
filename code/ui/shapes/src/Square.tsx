import { YStack } from '@thestralui/stacks'
import type { GetProps } from '@thestralui/web'
import { styled } from '@thestralui/web'

import { getShapeSize } from './getShapeSize'

export const Square = styled(
  YStack,
  {
    displayName: 'Square',
    alignItems: 'center',
    justifyContent: 'center',

    variants: {
      size: getShapeSize,

      // shape modifiers formerly inherited from ThemeableStack (now removed).
      circular: {
        true: {
          borderRadius: 100_000,
        },
      },

      transparent: {
        true: {
          backgroundColor: 'transparent',
        },
      },
    } as const,
  },
  {
    memo: true,
  }
)

export type SquareProps = GetProps<typeof Square>
