import type { KeyboardMetrics } from '@thestralui/react-native-types'

/** Browsers do not report native keyboard frames. */
export function useKeyboardFrame(_beforeAnimation = true): KeyboardMetrics | undefined {
  return undefined
}
