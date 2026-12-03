import { thestraluiPlugin } from '@thestralui/tailwind/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  clearScreen: false,
  plugins: [
    react(),
    thestraluiPlugin({
      components: ['thestralui', '@thestralui/select', '@thestralui/sheet'],
      config: './thestralui.config.ts',
      useReactNativeWebLite: true,
    }),
  ],
  server: {
    port: 5188,
    strictPort: true,
  },
  preview: {
    port: 5189,
    strictPort: true,
  },
})
