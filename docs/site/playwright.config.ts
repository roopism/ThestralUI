import { defineConfig } from '@playwright/test'

const preparedPort = process.env.W07_DOCS_PORT
const port = Number(preparedPort || process.env.PORT || 19651)
if (!Number.isInteger(port) || port < 19650 || port > 19699)
  throw Error('Use a port between 19650 and 19699.')
const baseURL = 'http://127.0.0.1:' + port

export default defineConfig({
  testMatch: 'browser.test.ts',
  use: { baseURL },
  webServer: {
    command: 'bun run dev',
    env: { PORT: String(port) },
    url: baseURL,
    reuseExistingServer: Boolean(preparedPort),
    timeout: 180_000,
  },
})
