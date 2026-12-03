import React from 'react'
import {
  Keyboard,
  Platform,
  type KeyboardEvent,
  type KeyboardMetrics,
} from 'react-native'

function useFrame(beforeAnimation: boolean): KeyboardMetrics | undefined {
  const [store] = React.useState(() => {
    let frame = Keyboard.metrics?.() ?? undefined
    return {
      getSnapshot: () => frame,
      subscribe(notify: () => void) {
        frame = Keyboard.metrics?.() ?? undefined
        const show = (event: KeyboardEvent) => {
          frame = event.endCoordinates
          notify()
        }
        const hide = () => {
          frame = undefined
          notify()
        }
        const subscriptions = [
          Keyboard.addListener('keyboardDidShow', show),
          Keyboard.addListener('keyboardDidHide', hide),
        ]
        if (beforeAnimation && Platform.OS === 'ios') {
          subscriptions.push(
            Keyboard.addListener('keyboardWillShow', show),
            Keyboard.addListener('keyboardWillChangeFrame', show),
            Keyboard.addListener('keyboardWillHide', hide)
          )
        }
        return () => subscriptions.forEach((subscription) => subscription.remove())
      },
    }
  })
  return React.useSyncExternalStore(store.subscribe, store.getSnapshot)
}

/** The keyboard's end frame in window coordinates, including frame changes while open. */
export function useKeyboardFrame(): KeyboardMetrics | undefined {
  return useFrame(true)
}

export const useKeyboardVisible = (): boolean => {
  return !!useFrame(false)
}
