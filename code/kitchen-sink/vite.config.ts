import { thestraluiPlugin } from '@thestralui/vite-plugin'
// @ts-ignore vite types require moduleResolution bundler
import { defineConfig } from 'vite'

export default defineConfig({
  clearScreen: true,
  plugins: [
    // thestraluiPlugin({
    //   components: ['@thestralui/sandbox-ui', 'thestralui'],
    //   config: 'src/thestralui.config.ts',
    //   optimize: process.env.EXTRACT === '1',
    // }),
  ].filter(Boolean),
})
