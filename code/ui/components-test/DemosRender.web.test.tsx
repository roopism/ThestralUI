import { animationsCSS } from '@thestralui/config/animations-css'
import { defaultConfig } from '@thestralui/config/v6'
import { createThestralUI, ThestralUIProvider } from '@thestralui/core'
import * as catalog from '@thestralui/demos'
import { PortalProvider } from '@thestralui/portal'
import { render } from '@testing-library/react'
import { readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import type { ComponentType } from 'react'
import { afterAll, beforeAll, expect, test, vi } from 'vitest'

const config = createThestralUI({ ...defaultConfig, animations: animationsCSS })
const demos = readdirSync(resolve(__dirname, '../../demos/src'))
  .filter((name) => name.endsWith('Demo.tsx'))
  .map((name) => name.replace(/\.tsx$/, ''))

beforeAll(() => {
  // jsdom has no layout or observer delivery.
  class Observer {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal('ResizeObserver', Observer)
  vi.stubGlobal('IntersectionObserver', Observer)
})
afterAll(() => vi.unstubAllGlobals())

function checkDemo(Demo: ComponentType) {
  const errors = vi.spyOn(console, 'error')
  try {
    const view = render(
      <ThestralUIProvider config={config} defaultTheme="light">
        <PortalProvider shouldAddRootHost>
          <div data-testid="demo-content">
            <Demo />
          </div>
        </PortalProvider>
      </ThestralUIProvider>
    )
    try {
      expect(
        view.getByTestId('demo-content').childElementCount,
        'empty demo'
      ).toBeGreaterThan(0)
    } finally {
      view.unmount()
    }
    expect(errors.mock.calls, 'demo logged an error').toEqual([])
  } finally {
    errors.mockRestore()
  }
}

test.each(demos)('%s renders from the shipped catalog', (name) => {
  const Demo = catalog[name as keyof typeof catalog]
  expect(typeof Demo).toBe('function')
  checkDemo(Demo as ComponentType)
})

test('rejects empty and broken catalog fixtures', () => {
  expect(() => checkDemo(() => null)).toThrow('empty demo')
  expect(() =>
    checkDemo(() => {
      throw Error('broken fixture')
    })
  ).toThrow('broken fixture')
  expect(() =>
    checkDemo(() => {
      console.error('broken fixture')
      return <button type="button" />
    })
  ).toThrow('demo logged an error')
})
