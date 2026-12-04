import { expect, test } from '@playwright/test'
import { mountCase } from './mount-case'

test('the native HTML select fits a multiline AX5 value and keeps keyboard and form selection', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await mountCase(page, 'NativeSelectReflowCase')
  await page.addStyleTag({ content: 'select { font-size: 1rem !important }' })
  const control = page.getByRole('combobox', { name: 'Destination' })
  await expect(control).toHaveValue('bay')
  const compact = (await control.boundingBox())!
  await control.focus()
  await page.locator('html').evaluate((el) => (el.style.fontSize = '357.1%'))
  await expect(control).toHaveCSS('white-space', 'break-spaces')
  const longValue = (await control.boundingBox())!
  expect(longValue.x).toBeGreaterThanOrEqual(0)
  expect(longValue.x + longValue.width).toBeLessThanOrEqual(320)
  await expect(control).toBeFocused()
  await control.press('l')
  await expect(control).toHaveValue('lake')
  expect(
    await control.evaluate((el: HTMLSelectElement) => new FormData(el.form!).get(el.name))
  ).toBe('lake')
  expect(longValue.height).toBeGreaterThan((await control.boundingBox())!.height)
  await control.selectOption('bay')
  await page.locator('html').evaluate((el) => (el.style.fontSize = ''))
  await expect
    .poll(async () => (await control.boundingBox())!.height)
    .toBe(compact.height)
})
