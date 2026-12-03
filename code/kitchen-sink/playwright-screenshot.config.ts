import { defineConfig } from '@playwright/test'
import kitchenSink from './playwright.config'

export default defineConfig({
  ...kitchenSink,
  testDir: './screenshots',
  projects: [{ name: 'screenshots' }],
})
