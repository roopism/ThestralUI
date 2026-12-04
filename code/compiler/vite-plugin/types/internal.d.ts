/**
 * Private implementation boundary for building another ThestralUI Vite integration on
 * top of the base compiler plugin. Not public API: the only consumer is
 * `@thestralui/tailwind/vite`, which needs the base plugins and the one config loader
 * they evaluate through so the ThestralUI config is never evaluated twice.
 */
export { createThestralUIPlugins } from './plugin.js';
export type { ThestralUIInternalPluginOptions, ThestralUIVitePluginOptions, } from './plugin.js';
export type { ViteThestralUILoader } from './loadThestralUI.js';
//# sourceMappingURL=internal.d.ts.map