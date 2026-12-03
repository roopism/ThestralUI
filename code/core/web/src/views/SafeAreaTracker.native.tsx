import { getSafeArea, hasSafeAreaSetup } from '@thestralui/native'

export function hasSafeAreaTracker(): boolean {
  return hasSafeAreaSetup()
}

export function SafeAreaTracker() {
  getSafeArea().state.useSafeAreaInsets!()
  return null
}
