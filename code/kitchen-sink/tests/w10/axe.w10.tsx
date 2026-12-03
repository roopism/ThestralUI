import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { existsSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { useCases } from '../../src/usecases/index.web'
import { reportFindings } from './findings'

const root = resolve(__dirname, '../../../..')
const demos = 'code/demos/src'
const cases = 'code/kitchen-sink/src/usecases'
const catalog = [
  ...readdirSync(join(root, demos))
    .filter((file) => file.endsWith('Demo.tsx'))
    .map((file) => ({
      route: 'demo',
      name: file.slice(0, -'Demo.tsx'.length),
      path: `${demos}/${file}`,
    })),
  ...Object.keys(useCases).map((name) => {
    // Aliased cases live alongside other exports. The registry identifies their loader.
    const path = [`${cases}/${name}.web.tsx`, `${cases}/${name}.tsx`].find((file) =>
      existsSync(join(root, file))
    )
    return { route: 'test', name, path: path ?? `${cases}/index.web.ts` }
  }),
]

async function scan(page: Page, path: string, scenario: string) {
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'])
    .analyze()
  return result.violations.flatMap(({ id, nodes }) =>
    nodes.map(({ target, failureSummary }) => {
      const snippet = `${scenario} | ${JSON.stringify(target)}`
      return {
        path,
        rule: `axe/${id}`,
        snippet,
        message: `${snippet} — ${failureSummary}`,
      }
    })
  )
}

test('T-10 rejects an unlabeled button in a temporary document', async ({ page }) => {
  await page.route('**/axe-fixture', (route) =>
    route.fulfill({
      contentType: 'text/html',
      body: '<html lang="en"><title>Test</title><main><button id="action">Save</button></main></html>',
    })
  )
  await page.goto('/axe-fixture')
  const check = () => scan(page, 'fixture.html', 'seed')
  expect(await check()).toEqual([])
  await page.locator('#action').evaluate((button) => button.replaceChildren())
  await expect(check()).resolves.toContainEqual(
    expect.objectContaining({ rule: 'axe/button-name', snippet: 'seed | ["#action"]' })
  )
})

for (const { name, route, path } of catalog) {
  for (const theme of ['light', 'dark'] as const) {
    for (const width of [390, 1280]) {
      test(`T-10 ${route}=${name} ${theme} ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 })
        await page.emulateMedia({ colorScheme: theme })
        const errors: string[] = []
        page.on('pageerror', (error) => errors.push(error.message))
        await page.goto(`/?${new URLSearchParams({ [route]: name, theme })}`)
        const mounted = page.locator(`[data-kitchen-sink-case="${name}"]`)
        await expect(mounted).toBeAttached()
        expect(
          await mounted.evaluate((el) => el.closest('.t_light, .t_dark')?.className)
        ).toContain(`t_${theme}`)
        await page.evaluate(async () => {
          await document.fonts.ready
          // contrast is a property of the settled screen: a scan taken mid enter-fade
          // measures blended colours. let finite animations, including ones the next
          // frames start, finish first (infinite ones such as spinners never do)
          const frame = () =>
            new Promise((resolve) => {
              requestAnimationFrame(resolve)
            })
          for (let pass = 0; pass < 5; pass++) {
            await frame()
            await frame()
            const running = document
              .getAnimations()
              .filter(
                (animation) =>
                  animation.playState !== 'finished' &&
                  animation.effect?.getComputedTiming().endTime !== Infinity
              )
            if (!running.length) break
            await Promise.all(
              running.map((animation) => animation.finished.catch(() => {}))
            )
          }
          // drivers that animate from JS write inline styles each frame and never show
          // up in getAnimations(): wait for five frames without a style write. an
          // endless JS animation cannot settle, so stop waiting after three seconds
          await new Promise<void>((resolve) => {
            let quiet = 0
            const observer = new MutationObserver(() => {
              quiet = 0
            })
            observer.observe(document.body, {
              attributes: true,
              attributeFilter: ['style'],
              subtree: true,
            })
            const started = performance.now()
            const tick = () => {
              if (++quiet >= 5 || performance.now() - started > 3000) {
                observer.disconnect()
                resolve()
              } else requestAnimationFrame(tick)
            }
            requestAnimationFrame(tick)
          })
        })
        const findings = await scan(
          page,
          path,
          `${route}=${name} | ${theme} | ${width}px`
        )
        expect(errors, 'uncaught errors invalidate the scan').toEqual([])
        await reportFindings(findings)
      })
    }
  }
}
