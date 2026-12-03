import { expect, test } from '@playwright/test'
import { phoneWithTouch, setupPage } from './test-utils'

test.use(phoneWithTouch)

test('a smaller visual viewport leaves the web form layout unchanged', async ({
  page,
}) => {
  await setupPage(page, { type: 'useCase', name: 'KeyboardAvoidingViewCase' })
  const save = page.getByTestId('keyboard-save')
  await expect(save).toBeVisible()
  await expect(page.getByText('Keyboard closed')).toBeVisible()
  const closed = await save.boundingBox()

  await page.getByTestId('keyboard-pin').fill('1234')
  await page.evaluate(() => {
    const viewport = window.visualViewport!
    Object.defineProperty(viewport, 'height', {
      configurable: true,
      value: document.documentElement.clientHeight - 300,
    })
    viewport.dispatchEvent(new Event('resize'))
  })
  await expect(page.getByText('Keyboard open')).toBeVisible()
  expect(await save.boundingBox()).toEqual(closed)

  const description = page.getByTestId('keyboard-description')
  await description.fill('Repair the roof\nReplace the gutters')
  await expect(description).toBeFocused()
  await save.click()
  await expect(page.getByText('Saved 1')).toBeVisible()
})
