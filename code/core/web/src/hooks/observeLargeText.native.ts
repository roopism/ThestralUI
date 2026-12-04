import { Dimensions } from 'react-native'
import { accessibilityTextScale } from './accessibilityTextScale'

export const initialLargeText = () =>
  Dimensions.get('window').fontScale > accessibilityTextScale

export function observeLargeText(publish: (large: boolean) => void) {
  const subscription = Dimensions.addEventListener(
    'change',
    ({ window }: { window: { fontScale: number } }) => {
      publish(window.fontScale > accessibilityTextScale)
    }
  )
  publish(initialLargeText())
  return () => subscription.remove()
}
