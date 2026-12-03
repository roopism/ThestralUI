import { readdirSync } from 'fs'
import { join } from 'path'

import { test } from '@playwright/test'

const output =
  process.env.W07_SCREENSHOTS_DIR ||
  join(__dirname, '../../thestralui.dev/public/screenshots')

const sizes = [
  {
    height: 650,
    width: 650,
  },
  {
    width: 1200,
    height: 630,
  },
]

for (const size of sizes) {
  const demos = readdirSync(join(__dirname, '../../demos/src'))
    .filter((file) => file.endsWith('Demo.tsx'))
    .map((demo) => demo.split('.')[0])
  for (const demo of demos) {
    test(`take screenshots for ${demo} for size ${size.width}x${size.height}`, async ({
      page,
    }) => {
      page.setViewportSize(size)
      await page.goto(`/?demo=${demo}&screenshot=true`)
      await new Promise((resolve) => setTimeout(() => resolve(true), 1000))
      await page.screenshot({
        path: join(output, `light/${demo}/${size.width}x${size.height}.png`),
        omitBackground: true,
      })

      await page.goto(`/?demo=${demo}&screenshot=true&theme=dark`)
      await new Promise((resolve) => setTimeout(() => resolve(true), 1000))
      await page.screenshot({
        path: join(output, `dark/${demo}/${size.width}x${size.height}.png`),

        omitBackground: true,
      })
    })
  }
}
