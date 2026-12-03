import type { InferThestralUIConfig } from '@thestralui/web'
import { createThestralUI } from 'thestralui'
import { config } from '@thestralui/thestralui-dev-config'

// annotated so the inferred type stays nameable from this file: without it tsc
// reaches for thestralui-dev-config's internal v6Themes path and calls it unportable
const tamaConf: InferThestralUIConfig<typeof config> = createThestralUI(config)

export type Conf = typeof tamaConf

declare module 'thestralui' {
  interface ThestralUICustomConfig extends Conf {}

  interface TypeOverride {
    groupNames(): 'card' | 'takeoutBody' | 'content' | 'item' | 'window' | 'navLink'
  }
}

export default tamaConf
