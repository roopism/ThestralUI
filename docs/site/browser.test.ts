import { readdirSync } from 'node:fs'
import { expect, test as base } from '@playwright/test'

const test = base.extend({
  page: async ({ page, baseURL }, runTest) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    page.on('request', (request) => {
      const url = new URL(request.url())
      if (/^https?:$/.test(url.protocol) && url.origin !== baseURL)
        errors.push('External request ' + url.href)
    })
    await runTest(page)
    expect(errors).toEqual([])
  },
})

const contracts = readdirSync(new URL('../components/', import.meta.url)).filter((name) =>
  name.endsWith('.md')
)

for (const contract of contracts) {
  const id = contract.slice(0, -3)
  test(id + ' renders its live example', async ({ page }) => {
    await page.goto('/components/' + id + '/')
    const preview = page.locator('#live-example')
    await expect(preview.locator('noscript')).toHaveCount(0)
    await expect.poll(() => preview.ariaSnapshot()).toMatch(/\S/)
  })
}

test('the AspectRatio reference changes the live frame from landscape to square', async ({
  page,
}) => {
  await page.goto('/docs/components/aspect-ratio/')
  const preview = page.locator('#live-example')
  const label = preview.getByRole('status')
  const ratio = () =>
    preview.locator('#format-preview').evaluate((frame) => {
      const { width, height } = frame.getBoundingClientRect()
      return width / height
    })
  await expect(label).toHaveText('16:9')
  await expect.poll(ratio).toBeCloseTo(16 / 9, 2)
  await preview.getByRole('button', { name: 'Switch to square' }).click()
  await expect(label).toHaveText('1:1')
  await expect.poll(ratio).toBeCloseTo(1, 2)
  await page.getByRole('link', { name: 'View the example source and prop types' }).click()
  await expect(page.locator('#example-source')).toContainText('@thestralui/aspect-ratio')
  await expect(page.locator('#live-example').getByRole('status')).toHaveText('16:9')
})

test('desktop navigation filters and opens component pages', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('navigation', { name: 'Main' }).getByText('Components').click()
  const nav = page.getByRole('navigation', { name: 'Documentation index' })
  const search = nav.getByRole('searchbox', { name: 'Find a page' })
  await search.fill('unknown-page-123')
  await expect(nav.getByRole('status')).toHaveText('No matching pages.')
  await search.fill('dialog')
  await expect(nav.locator('a[href="/components/button/"]')).toBeHidden()
  await nav.locator('a[href="/components/dialog/"]').click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Dialog')
})

test('mobile navigation opens on demand and closes after following a link', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/components/')
  const nav = page.getByRole('navigation', { name: 'Documentation index' })
  await expect(nav).toBeHidden()
  await page.getByText('Browse documentation', { exact: true }).click()
  await nav.getByRole('searchbox').fill('button')
  await nav.locator('a[href="/components/button/"]').click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Button')
  await expect(nav).toBeHidden()
})

test('button counts presses and copies its displayed source', async ({
  page,
  browserName,
}) => {
  // Headless Chromium denies clipboard writes that desktop Chrome allows after a click.
  if (browserName === 'chromium')
    await page.context().grantPermissions(['clipboard-write'])
  await page.goto('/components/button/')
  const preview = page.locator('#live-example')
  await preview.getByRole('button', { name: 'Record sighting' }).click()
  await expect(preview.getByRole('status')).toHaveText('Sightings recorded: 1')

  const source = await page.locator('#example-source').innerText()
  await page.getByRole('button', { name: 'Copy code' }).click()
  await expect(page.locator('#copy-status')).toHaveText('Example copied.')
  // Paste through a trusted keyboard gesture across browser engines.
  await page.evaluate(() => {
    const input = document.createElement('textarea')
    document.body.append(input)
    input.focus()
  })
  await page.keyboard.press('ControlOrMeta+v')
  await expect(page.getByRole('textbox')).toHaveValue(source)
})

test('dialog opens with a name and returns to its trigger', async ({ page }) => {
  await page.goto('/components/dialog/')
  const trigger = page.getByRole('button', { name: 'Read route briefing' })
  await trigger.click()
  const dialog = page.getByRole('dialog', { name: 'River crossing' })
  await dialog.getByRole('button', { name: 'Back to map' }).click()
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})
