import { expect, test, type Page } from '@playwright/test'
import { readdirSync } from 'node:fs'
import { resolve } from 'node:path'

const demos = readdirSync(resolve(__dirname, '../../demos/src'))
  .filter((name) => name.endsWith('Demo.tsx'))
  .map((name) => name.replace(/\.tsx$/, ''))
  .sort()

function collectErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  return errors
}

async function checkDemo(page: Page, name: string, errors: string[]) {
  expect(errors, name).toEqual([])
  const content = page.locator(`[data-demo="${name}"] :visible`).first()
  await expect(content, name).toBeVisible()
  expect(errors, name).toEqual([])
}

test('discovers the shipped demo catalog', () => {
  expect(demos).toContain('ButtonDemo')
})

for (const demo of demos) {
  test(`${demo} renders without errors`, async ({ page }) => {
    const errors = collectErrors(page)
    await page.goto(`/?demo=${demo}&animationDriver=css`, { waitUntil: 'networkidle' })
    await checkDemo(page, demo, errors)
  })
}

test('detects console errors, uncaught errors and an empty demo inside a populated shell', async ({
  page,
}) => {
  const errors = collectErrors(page)
  await page.setContent(
    '<main>Catalog toolbar</main><div data-demo="Fixture"><button>Press</button></div>'
  )
  await checkDemo(page, 'Fixture', errors)
  await page.evaluate(() => console.error('broken demo'))
  await expect(checkDemo(page, 'Fixture', errors)).rejects.toThrow(/broken demo/)
  errors.length = 0
  await page.evaluate(() =>
    setTimeout(() => {
      throw Error('render failed')
    }, 0)
  )
  await expect.poll(() => errors).toContain('render failed')
  await expect(checkDemo(page, 'Fixture', errors)).rejects.toThrow(/render failed/)
  await page.locator('[data-demo]').evaluate((node) => node.replaceChildren())
  await expect(checkDemo(page, 'Fixture', [])).rejects.toThrow(/toBeVisible/)
})
