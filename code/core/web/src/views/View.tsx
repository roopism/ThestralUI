import { validStyles } from '@thestralui/helpers'

import { createComponent } from '../createComponent'
import type {
  StackNonStyleProps,
  StackStyle,
  StackStyleBase,
  StaticConfig,
  ThestralUIElement,
} from '../types'

export type View = ThestralUIElement
export type ViewNonStyleProps = StackNonStyleProps
export type ViewStylePropsBase = StackStyleBase
export type ViewStyle = StackStyle
export type ViewProps = ViewNonStyleProps & ViewStyle

/**
 * Shared by every frontend's View. `createComponent` never mutates the config it
 * receives, so another frontend spreads this and adds its own descriptor rather
 * than touching the regular View singleton.
 */
export const viewStaticConfig: StaticConfig = {
  acceptsClassName: true,
  validStyles,
}

export const View = createComponent<
  ViewProps,
  View,
  ViewNonStyleProps,
  ViewStylePropsBase
>({ ...viewStaticConfig, displayName: 'View' })
