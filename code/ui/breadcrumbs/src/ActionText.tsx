import { isWeb, styled } from '@thestralui/core'
import { SizableText } from '@thestralui/text'

// Keep short labels and the overflow glyph reachable at every font size.
export const ActionText = styled(
  SizableText,
  isWeb ? { cursor: 'pointer' } : { minWidth: 44, minHeight: 44, verticalAlign: 'middle' }
)
