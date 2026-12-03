import type { MatchMedia } from '@thestralui/web'

import { NativeMediaQueryList } from './mediaQueryList.native'

export const matchMedia: MatchMedia = (query) => {
  return new NativeMediaQueryList(query)
}
