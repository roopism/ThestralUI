import { config } from '@thestralui/thestralui-dev-config'
import { createThestralUI } from 'thestralui'

const tamaConf = createThestralUI(config)

export type Conf = typeof tamaConf

declare module 'thestralui' {
  interface ThestralUICustomConfig extends Conf {}

  interface TypeOverride {
    groupNames(): 'card' | 'takeoutBody' | 'content' | 'item'
  }
}

export default tamaConf
