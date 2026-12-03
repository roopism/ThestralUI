import type { ColorTokens, ThemeTokens } from '@thestralui/core'
import {
  createStyledHOC,
  useReducedMotion,
  useTheme,
  variableToString,
  View,
} from '@thestralui/core'
import type { YStackProps } from '@thestralui/stacks'
import { YStack } from '@thestralui/stacks'
import { ActivityIndicator, Platform } from 'react-native'
import { spinnerSize } from './spinnerSize'

type SpinnerExtraProps = {
  size?: 'small' | 'large'
  color?: (ColorTokens | ThemeTokens | (string & {})) | null
}

export type SpinnerProps = Omit<YStackProps, 'children' | keyof SpinnerExtraProps> &
  SpinnerExtraProps

export const Spinner = createStyledHOC(YStack, (props: SpinnerProps, ref) => {
  const { size, color: colorProp, ...stackProps } = props
  const theme = useTheme()
  const reducedMotion = useReducedMotion()
  const { diameter, radius } = spinnerSize(size)
  let color = colorProp as string
  if (color && theme[color]) {
    color = variableToString(theme[color])
  }
  return (
    <YStack ref={ref} role="progressbar" {...stackProps}>
      {reducedMotion && Platform.OS === 'android' ? (
        // Android makes its native ProgressBar invisible when animating is false.
        <View
          style={{
            alignSelf: 'center',
            width: diameter,
            height: diameter,
            borderRadius: radius,
            borderWidth: 2,
            borderColor: color || variableToString(theme.color),
            borderTopColor: 'transparent',
          }}
        />
      ) : (
        <ActivityIndicator
          size={size}
          color={color}
          animating={!reducedMotion}
          hidesWhenStopped={!reducedMotion}
        />
      )}
    </YStack>
  )
})
