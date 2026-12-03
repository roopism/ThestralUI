import { expect, test } from '@playwright/test'
import { join } from 'node:path'
import { readScenarios, runScenario, type Target } from '../scenarios/contract'

for (const scenario of readScenarios(join(__dirname, '../scenarios'))) {
  test(scenario.id, async ({ page }) => {
    await page.goto('/?test=' + scenario.fixture)
    const lookup = (target: Target) =>
      target.role === 'text'
        ? page
            .getByText(target.name, { exact: true })
            .and(page.locator(':not([aria-hidden="true"], [aria-hidden="true"] *)'))
        : page.getByRole(target.role, { name: target.name, exact: true })
    await runScenario(
      scenario,
      async (target) => {
        const locator = lookup(target)
        await expect(locator).toHaveCount(1)
        await expect(locator).toBeVisible()
        return {
          visible: true,
          checked: (await locator.getAttribute('aria-checked')) === 'true',
          selected: (await locator.getAttribute('aria-selected')) === 'true',
          busy: (await locator.getAttribute('aria-busy')) === 'true',
          disabled: await locator.isDisabled(),
        }
      },
      (target) => lookup(target).click(),
      async (first, second) => {
        const other = await lookup(second).elementHandle()
        return lookup(first).evaluate(
          (node, after) =>
            !!(node.compareDocumentPosition(after!) & Node.DOCUMENT_POSITION_FOLLOWING),
          other
        )
      }
    )
  })
}
