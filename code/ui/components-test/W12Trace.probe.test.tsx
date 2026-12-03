import { getDefaultThestralUIConfig } from '@thestralui/config-default'
import { ThestralUIProvider, createThestralUI } from '@thestralui/core'
import { cleanup, fireEvent, isInaccessible, render } from '@testing-library/react'
import { join } from 'node:path'
import { afterAll, afterEach, test, vi } from 'vitest'
import {
  readScenarios,
  runScenario,
  type Target,
} from '../../kitchen-sink/scenarios/contract'
import * as fixtures from '../../kitchen-sink/src/usecases/W12Scenarios'

const config = createThestralUI(getDefaultThestralUIConfig())
class LayoutObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
vi.stubGlobal('ResizeObserver', LayoutObserver)
vi.stubGlobal('IntersectionObserver', LayoutObserver)
const originalScroll = HTMLElement.prototype.scrollIntoView
HTMLElement.prototype.scrollIntoView = () => {}
afterAll(() => {
  HTMLElement.prototype.scrollIntoView = originalScroll
})
afterAll(() => vi.unstubAllGlobals())
afterEach(cleanup)

for (const scenario of readScenarios(join(__dirname, '../../kitchen-sink/scenarios'))) {
  test(scenario.id, async () => {
    const Fixture = fixtures[scenario.fixture as keyof typeof fixtures]
    const app = render(
      <ThestralUIProvider config={config} defaultTheme="light">
        <Fixture />
      </ThestralUIProvider>
    )
    const get = async (target: Target) => {
      if (target.role !== 'text')
        return app.findByRole(target.role, { name: target.name })
      const matches = (await app.findAllByText(target.name, { exact: true })).filter(
        (n) => !isInaccessible(n)
      )
      if (matches.length !== 1)
        throw Error('expected one accessible text: ' + target.name)
      return matches[0]
    }
    try { await runScenario(
      scenario,
      async (target) => {
        const node = target.role === 'switch' ? app.getByRole(target.role, { name: target.name }) : await get(target)
        const state = (key: string) =>
          node.hasAttribute('aria-' + key)
            ? node.getAttribute('aria-' + key) === 'true'
            : undefined
        return {
          visible: !isInaccessible(node),
          checked: state('checked'),
          selected: state('selected'),
          busy: state('busy'),
          disabled: node.hasAttribute('disabled') || state('disabled'),
        }
      },
      async (target) => {
        const node = await get(target)
        if (target.role === 'combobox') {
          fireEvent.keyDown(node, { key: 'Enter' })
          return
        }
        fireEvent.mouseDown(node)
        fireEvent.mouseUp(node)
        if (target.role === 'switch') {
          const mark = (step: string) => console.log('W12 event', step, 'aria-checked=', node.getAttribute('aria-checked'))
          const changes = new MutationObserver(() => mark('DOM commit'))
          changes.observe(node, { attributes: true, attributeFilter: ['aria-checked'] })
          node.addEventListener('click', () => mark('click dispatched'), { once: true })
          node.click()
          queueMicrotask(() => mark('microtask'))
          await Promise.resolve()
        } else fireEvent.click(node)
      },
      async (a, b) =>
        !!(
          (await get(a)).compareDocumentPosition(await get(b)) &
          Node.DOCUMENT_POSITION_FOLLOWING
        )
    ) } finally { if (scenario.id === 'switch.toggle') await new Promise((r) => setTimeout(r, 50)) }
  })
}
