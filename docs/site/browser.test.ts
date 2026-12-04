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

test('empty wraps large text in RTL and its action works from the keyboard', async ({
  page,
}) => {
  await page.goto('/docs/components/empty/')
  const preview = page.locator('#live-example')
  const group = preview.getByRole('group', { name: 'No matching trails' })
  await expect(group).toBeVisible()
  await preview.evaluate((element) => {
    element.setAttribute('dir', 'rtl')
    element.style.inlineSize = '14rem'
    element.tabIndex = -1
  })
  await page.addStyleTag({
    content:
      '#live-example :is(h2, p) { font-size: 2rem !important; line-height: 1.3 !important; }',
  })
  await expect(group).toHaveCSS('direction', 'rtl')
  await expect(group).toHaveCSS('align-items', 'center')
  const description = group.getByText(
    'Clear the distance filter to see every trail in this guide.'
  )
  const lines = await description.evaluate((element) => {
    const range = document.createRange()
    range.selectNodeContents(element)
    return new Set(Array.from(range.getClientRects(), (rect) => rect.top)).size
  })
  expect(lines).toBeGreaterThan(1)
  expect(
    await group.evaluate((element) => element.scrollWidth <= element.clientWidth)
  ).toBe(true)
  expect(
    await preview.evaluate((element) => element.scrollWidth <= element.clientWidth)
  ).toBe(true)
  await preview.focus()
  await page.keyboard.press('Tab')
  await expect(group.getByRole('button', { name: 'Clear filter' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(preview.getByText('Cedar Loop · 4 km')).toBeVisible()
})
