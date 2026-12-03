import type { GetProps } from '@thestralui/core'
import { View, styled } from '@thestralui/core'

export interface StackVariants {}

export type YStackProps = GetProps<typeof YStack>
export type XStackProps = YStackProps
export type ZStackProps = YStackProps

/**
 * @summary A view that arranges its children in a vertical line.
 * @see — Docs https://github.com/roopism/thestralUI
 */
export const YStack = styled(View, {
  flexDirection: 'column',
})

YStack['displayName'] = 'YStack'

/**
 * @summary A view that arranges its children in a horizontal line.
 * @see — Docs https://github.com/roopism/thestralUI
 */
export const XStack = styled(View, {
  flexDirection: 'row',
})

XStack['displayName'] = 'XStack'

/**
 * @summary A view that stacks its children on top of each other.
 * @see — Docs https://github.com/roopism/thestralUI
 */
export const ZStack = styled(
  YStack,
  {
    position: 'relative',
  },
  {
    neverFlatten: true,
    isZStack: true,
  }
)

ZStack['displayName'] = 'ZStack'
