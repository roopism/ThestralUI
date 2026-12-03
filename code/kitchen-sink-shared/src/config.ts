import { defaultConfig } from '@thestralui/config/v6'
import { createThestralUI } from 'thestralui'

export const config = createThestralUI(defaultConfig)

export type Conf = typeof config

declare module 'thestralui' {
  interface ThestralUICustomConfig extends Conf {}
}
