import { useAccessibleLayout } from '@thestralui/helpers/useAccessibleLayout'
import { YStack } from '@thestralui/stacks'
import type { GetProps } from '@thestralui/web'
import { createStyledHOC, isWeb, styled, withStaticProperties } from '@thestralui/web'

// Unstyled Card frame: structural layout only. Radius, padding, and the theme
// background live in the thestralui skin (code/ui/thestralui/src/components/Card.tsx).
export const CardFrame = styled(YStack, {
  displayName: 'Card',
  position: 'relative',
})

const CardHeaderFrame = styled(YStack, {
  displayName: 'CardHeader',
  zIndex: 10,
  backgroundColor: 'transparent',
  marginBottom: 'auto',
})

export const CardHeader = isWeb
  ? createStyledHOC(CardHeaderFrame, (props, ref) => (
      <CardHeaderFrame
        data-ax-reflow={useAccessibleLayout() || undefined}
        {...props}
        ref={ref}
      />
    ))
  : CardHeaderFrame

const CardFooterFrame = styled(CardHeaderFrame, {
  displayName: 'CardFooter',
  zIndex: 5,
  flexDirection: 'row',
  marginTop: 'auto',
  marginBottom: 0,
})

export const CardFooter = createStyledHOC(CardFooterFrame, (props, ref) => {
  const stacked = useAccessibleLayout()
  return (
    <CardFooterFrame
      data-ax-reflow={(isWeb && stacked) || undefined}
      {...(stacked && { flexDirection: 'column' })}
      {...props}
      ref={ref}
    />
  )
})

export const CardBackground = styled(YStack, {
  displayName: 'CardBackground',
  zIndex: 0,
  position: 'absolute',
  inset: 0,
  overflow: 'hidden',
  pointerEvents: 'none',
  padding: 0,
})

export type CardHeaderProps = GetProps<typeof CardHeader>
export type CardFooterProps = GetProps<typeof CardFooter>
export type CardProps = GetProps<typeof CardFrame>

export const Card = withStaticProperties(CardFrame, {
  Header: CardHeader,
  Footer: CardFooter,
  Background: CardBackground,
})
