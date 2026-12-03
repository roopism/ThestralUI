import { stylePropsTextOnly, validStyles } from '@thestralui/helpers'

import { createComponent } from '../createComponent'
import { styledDynamic } from '../helpers/styledDynamic'
import type {
  StaticConfig,
  ThestralUITextElement,
  TextNonStyleProps,
  TextProps,
  TextStylePropsBase,
} from '../types'

export type Text = ThestralUITextElement

const ellipsisStyle =
  process.env.THESTRALUI_TARGET === 'web'
    ? {
        maxWidth: '100%',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
      }
    : {
        numberOfLines: 1,
        lineBreakMode: 'clip',
      }

/**
 * Shared by every frontend's Text — see the note on `viewStaticConfig`.
 */
export const textStaticConfig: StaticConfig = {
  acceptsClassName: true,
  isText: true,

  defaultProps:
    process.env.THESTRALUI_TARGET === 'web'
      ? undefined
      : {
          suppressHighlighting: true,
        },

  inlineProps: new Set(['maxFontSizeMultiplier']),

  variants: {
    ...(process.env.THESTRALUI_TARGET === 'web' && {
      numberOfLines: styledDynamic<number>((numberOfLines) => {
        if (numberOfLines === 1) {
          return {
            maxWidth: '100%',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }
        }
        return numberOfLines >= 1
          ? {
              maxWidth: '100%',
              WebkitLineClamp: numberOfLines,
              WebkitBoxOrient: 'vertical',
              display: '-webkit-box',
              overflow: 'hidden',
            }
          : null
      }),
    }),

    ellipsis: {
      true: ellipsisStyle,
    },
  },

  validStyles: {
    ...validStyles,
    ...stylePropsTextOnly,
  },
}

export const Text = createComponent<
  TextProps,
  Text,
  TextNonStyleProps,
  TextStylePropsBase
>({ ...textStaticConfig, displayName: 'Text' })
