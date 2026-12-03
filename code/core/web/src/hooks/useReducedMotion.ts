import { useSyncExternalStore } from 'react'
import { matchMedia } from '../helpers/matchMedia'

let preference: ReturnType<typeof matchMedia> | undefined
const query = () => (preference ??= matchMedia('(prefers-reduced-motion: reduce)'))

export const getReducedMotion = () => query().matches

function subscribe(listener: () => void) {
  const media = query()
  media.addListener(listener)
  return () => media.removeListener(listener)
}

const noMotion = () => false
const noSubscription = () => () => {}

export const useAnimationReducedMotion = (enabled: boolean) =>
  useSyncExternalStore(
    enabled ? subscribe : noSubscription,
    enabled ? getReducedMotion : noMotion,
    noMotion
  )

export const useReducedMotion = () => useAnimationReducedMotion(true)
