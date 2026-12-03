import { matchMedia } from '@thestralui/react-native-media-driver'
import { setupMatchMedia } from '@thestralui/web'

export function setupMedia<Media extends Record<string, any>>(media: Media): Media {
  setupMatchMedia(matchMedia)
  return media
}
