import type { UseMediaState } from '@thestralui/web'
import { useMedia } from 'thestralui'

export const useGroupMedia = (name: string): UseMediaState => {
  const allMedia = useMedia()

  return allMedia
}
