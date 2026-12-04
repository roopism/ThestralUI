import { defineConfig } from '@playwright/test'

export default defineConfig({
  outputDir: './test-results',
  testDir: '.',
  outputDir: './test-results',
  testMatch: '*.spec.ts',
  use: { headless: true },
  workers: 1,
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
})
