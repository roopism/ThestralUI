import { defineConfig } from '@playwright/test'
import kitchenSink from './playwright.config'

export default defineConfig({
  ...kitchenSink,
  testDir: '../..',
  testMatch: [
    '**/code/kitchen-sink/tests/DemosRender.test.tsx',
    '**/code/kitchen-sink/tests/CombinedFormScreen.test.tsx',
    '**/code/kitchen-sink/tests/w10/CombinedFormReflow.w10.tsx',
    '**/scripts/gates/i18n/CombinedFormReflow.spec.ts',
  ],
  retries: 0,
  use: { ...kitchenSink.use, headless: true },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
  ],
})
