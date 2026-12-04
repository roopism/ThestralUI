import { useKeyboardFrame as useFrame } from '@thestralui/web/keyboard-frame'
import type { KeyboardMetrics } from 'react-native'

/** The keyboard's end frame in window coordinates, including frame changes while open. */
export function useKeyboardFrame(): KeyboardMetrics | undefined {
  return useFrame()
}

export const useKeyboardVisible = (): boolean => {
  return !!useFrame(false)
}
