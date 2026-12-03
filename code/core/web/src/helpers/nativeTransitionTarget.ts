import type { NativeTransitionTarget } from '@thestralui/style-grammar/runtime'

// web build: there is no native target to detect
export function detectNativeTransitionTarget(): NativeTransitionTarget | null {
  return null
}
