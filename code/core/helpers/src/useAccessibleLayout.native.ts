import { useWindowDimensions } from 'react-native'
import { accessibilityTextScale } from './accessibilityTextScale'

export function useAccessibleLayout(): boolean {
  return useWindowDimensions().fontScale > accessibilityTextScale
}
