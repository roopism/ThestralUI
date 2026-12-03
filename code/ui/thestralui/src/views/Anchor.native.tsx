import { createStyledHOC, styled } from '@thestralui/core'
import type { SizableTextProps } from '@thestralui/text'
import { SizableText } from '@thestralui/text'
import { Linking } from 'react-native'

export interface AnchorExtraProps {
  href?: string
  target?: string
  rel?: string
}

export type AnchorProps = SizableTextProps & AnchorExtraProps

const AnchorFrame = styled(SizableText, {
  displayName: 'Anchor',
  className: 'tm-anchor',
  render: 'a',
  role: 'link',
})

export const Anchor = createStyledHOC(
  AnchorFrame,
  ({ href, target, rel, ...props }: AnchorProps, ref) => {
    return (
      <AnchorFrame
        {...props}
        onPress={(event) => {
          props.onPress?.(event)
          if (href !== undefined) {
            Linking.openURL(href)
          }
        }}
        ref={ref as any}
      />
    )
  }
)
