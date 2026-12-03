/**
 * Private implementation boundary for building another ThestralUI Vite integration on
 * top of the base compiler plugin. Not public API: the only consumer is
 * `@thestralui/tailwind/vite`, which needs the base plugins and the one config loader
 * they evaluate through so the ThestralUI config is never evaluated twice.
 */
export { createThestralUIPlugins } from './plugin'
export type {
  ThestralUIInternalPluginOptions,
  ThestralUIVitePluginOptions,
} from './plugin'
export type { ViteThestralUILoader } from './loadThestralUI'
