import { expect, test, type Page } from '@playwright/test'
import { resolve } from 'node:path'
import { families, schemes, viewports } from './matrix'

const states: Record<keyof typeof families, (page: Page) => Promise<void>> = {
  async Accordion(page) {
    const trigger = page.getByRole('button', { name: /Take a cold shower/ })
    await trigger.click()
    await expect(page.getByText(/Cold showers can help/)).toBeVisible()
  },
  async AlertDialog(page) {
    await page.getByRole('button', { name: 'Show Alert' }).click()
    await expect(page.getByRole('alertdialog')).toBeVisible()
  },
  async Anchor(page) {
    const link = page.getByTestId('test-anchor')
    await link.focus()
    await expect(link).toBeFocused()
    await expect(page.getByRole('link', { name: 'hi' })).toHaveCount(2)
  },
  async Avatar(page) {
    await expect(page.getByRole('img', { name: 'Cam' })).toBeVisible()
    await expect(page.getByRole('img', { name: 'Nate Wienert' })).toBeVisible()
  },
  async Button(page) {
    const button = page.getByRole('button', { name: 'Outlined', exact: true })
    await button.focus()
    await expect(button).toBeFocused()
    await expect(
      page.getByRole('button', { name: 'disabled', exact: true })
    ).toBeDisabled()
  },
  async Card(page) {
    await page.getByRole('button', { name: 'Purchase' }).first().focus()
    await expect(page.getByText('Sony A7IV').first()).toBeVisible()
  },
  async Checkbox(page) {
    const checkbox = page.getByRole('checkbox').first()
    await checkbox.click()
    await expect(checkbox).toBeChecked()
  },
  async ContextMenu(page) {
    await page.getByText('Right Click or Long Press').click({ button: 'right' })
    await expect(page.getByText('About Notes')).toBeVisible()
  },
  async Dialog(page) {
    await page.getByRole('button', { name: 'Show Dialog' }).click()
    await page.getByLabel('Name', { exact: true }).fill('Ada')
    await expect(page.getByRole('dialog')).toBeVisible()
  },
  async Field(page) {
    await page.getByPlaceholder('ada@example.com').fill('ada@invalid.test')
    await page.getByPlaceholder('Ada Lovelace').focus()
    await expect(page.getByText('Use an @example.com address')).toBeVisible()
  },
  async Forms(page) {
    await page.getByRole('textbox', { name: 'Email' }).fill('ada@example.com')
    await page.getByRole('button', { name: 'Submit' }).focus()
    await expect(page.getByText('Ready', { exact: true })).toBeVisible()
  },
  async Group(page) {
    await page.getByRole('button', { name: 'Third' }).focus()
    await expect(page.getByText('Second subtitle')).toBeVisible()
  },
  async Headings(page) {
    await expect(page.getByRole('heading', { name: 'Heading 1' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Heading 6' })).toBeVisible()
  },
  async Image(page) {
    const image = page.getByRole('img')
    await expect(image).toBeVisible()
    await expect(image).toHaveCSS('width', '200px')
    await expect(image).toHaveCSS('height', '300px')
  },
  async Inputs(page) {
    const input = page.getByPlaceholder('Enter your details...')
    await input.fill('First line\nSecond line')
    await expect(input).toBeFocused()
  },
  async Label(page) {
    await page.getByText('Name', { exact: true }).click()
    await expect(page.getByRole('textbox', { name: 'Name' })).toBeFocused()
  },
  async LinearGradient(page) {
    await expect
      .poll(() =>
        page
          .locator('#root .is_View:empty')
          .evaluateAll(
            (views) =>
              views.filter((view) =>
                getComputedStyle(view).backgroundImage.startsWith('linear-gradient(')
              ).length
          )
      )
      .toBe(2)
  },
  async ListItem(page) {
    await page.getByText('Twinkles').hover()
    await expect(page.getByText('Moon', { exact: true }).first()).toBeVisible()
  },
  async Menu(page) {
    await page.getByRole('button', { name: 'Open', exact: true }).click()
    await expect(page.getByText('About Notes')).toBeVisible()
  },
  async Popover(page) {
    await page.getByRole('button').nth(1).click()
    await page.locator('#bottom-popover').fill('Ada')
    await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible()
  },
  async Progress(page) {
    await page.getByTestId('progress-set-90').click()
    await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '90')
  },
  async RadioGroup(page) {
    const radio = page.getByRole('radio').first()
    await radio.click()
    await expect(radio).toBeChecked()
  },
  async ScrollView(page) {
    await page.getByTestId('scroll-to-end-btn').click()
    await expect(page.locator('#item-49')).toBeInViewport()
  },
  async Select(page) {
    const trigger = page.locator('#select-demo-1')
    await trigger.click()
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(page.getByText('Fruits', { exact: true }).first()).toBeVisible()
  },
  async Separator(page) {
    await expect(
      page.locator('[role="separator"][aria-orientation="horizontal"]')
    ).toHaveCount(1)
    await expect(
      page.locator('[role="separator"][aria-orientation="vertical"]')
    ).toHaveCount(2)
  },
  async Shapes(page) {
    const circle = page.locator('#root .is_View:empty + .is_View:empty')
    await expect(circle).toHaveCSS('width', '100px')
    await expect(circle).toBeInViewport()
  },
  async Sheet(page) {
    await page.getByRole('button', { name: 'Open', exact: true }).click()
    const input = page.getByRole('textbox')
    await input.fill('Sheet content')
    await expect(input).toBeInViewport()
  },
  async Slider(page) {
    const thumb = page.getByRole('slider').last()
    await thumb.press('End')
    await expect(thumb).toHaveAttribute('aria-valuenow', '100')
  },
  async Spinner(page) {
    const icons = page.getByRole('progressbar').locator('svg')
    await expect(icons.first()).toHaveAttribute('width', '20')
    await expect(icons.last()).toHaveAttribute('width', '36')
  },
  async Stacks(page) {
    const stacks = page.locator('#root .is_View:has(> .is_View:empty:nth-child(3))')
    await expect(stacks).toHaveCount(3)
    await expect(stacks.nth(0)).toHaveCSS('flex-direction', 'column')
    await expect(stacks.nth(1)).toHaveCSS('flex-direction', 'row')
    await expect(stacks.nth(2).locator(':scope > :first-child')).toHaveCSS(
      'position',
      'absolute'
    )
  },
  async Switch(page) {
    const toggle = page.getByRole('switch').first()
    await toggle.click()
    await expect(toggle).toBeChecked()
  },
  async Tabs(page) {
    await page.getByRole('tab', { name: 'Connections' }).click()
    await expect(page.getByRole('tabpanel')).toHaveText('Connections')
  },
  async Text(page) {
    await expect(page.locator('strong')).toHaveText('Strong')
    await expect(page.locator('em')).toHaveText('Em')
  },
  async Toast(page) {
    await page.getByTestId('toast-loading').click()
    await expect(page.getByText('Loading data...', { exact: true })).toBeVisible()
  },
  async ToggleGroup(page) {
    const toggle = page.getByLabel('Center aligned').first()
    await toggle.click()
    await expect(toggle).toHaveAttribute('data-state', 'on')
  },
  async Tooltip(page) {
    await page.getByRole('button').first().hover()
    await expect(page.getByText('Top end', { exact: true }).first()).toBeVisible()
  },
}

for (const family of Object.keys(states) as (keyof typeof families)[]) {
  for (const scheme of schemes) {
    for (const [size, viewport] of Object.entries(viewports)) {
      const name = `${family}-${scheme}-${size}`
      test(name, async ({ page }) => {
        await page.setViewportSize(viewport)
        await page.emulateMedia({ colorScheme: scheme })
        if (family === 'Avatar' || family === 'Image') {
          // Both demos use remote photos. Capture the loaded state with a stable local asset.
          await page.route(
            /^https:\/\/(?:images\.unsplash\.com|picsum\.photos)\//,
            (route) =>
              route.fulfill({ path: resolve(__dirname, '../public/thestralui-icon.svg') })
          )
        }
        await page.goto(
          `/?${families[family]}&screenshot=true&theme=${scheme}&animationDriver=css`
        )
        await expect(page.locator(`.t_${scheme}`).first()).toBeAttached()
        // screenshot mode makes the page transparent; paint the theme background so dark
        // captures show text meant for a dark page instead of the browser's white canvas
        await page.addStyleTag({
          content: 'html:root { background-color: var(--background) !important; }',
        })
        await states[family](page)
        await page.evaluate(async () => {
          await document.fonts.ready
          await Promise.all(Array.from(document.images, (image) => image.decode()))
        })
        await expect(page).toHaveScreenshot(name + '.png')
      })
    }
  }
}
