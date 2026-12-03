import '@testing-library/jest-dom'
import { getDefaultThestralUIConfig } from '@thestralui/config-default'
import { ThestralUIProvider, createThestralUI } from '@thestralui/core'
import { Select } from '@thestralui/select'
import { fireEvent, render } from '@testing-library/react'
import { expect, test } from 'vitest'

const config = createThestralUI(getDefaultThestralUIConfig('web'))

// a hover focuses its item inside the same event, so the active flip and the
// focus styles commit together. focusing a frame later (the emitter's rAF) made
// WebKit commit twice per hover and broke the Select render budget.
test('hovering an item focuses it within the same event', async () => {
  // jsdom has no scrollIntoView, which the open effect calls
  Element.prototype.scrollIntoView ??= () => {}
  const view = render(
    <ThestralUIProvider config={config} defaultTheme="light">
      <Select defaultValue="a" defaultOpen>
        <Select.Trigger aria-label="pick">
          <Select.Value />
        </Select.Trigger>
        <Select.Content>
          <Select.Viewport>
            {['a', 'b', 'c'].map((value) => (
              <Select.Item key={value} value={value} aria-label={value}>
                <Select.ItemText>{value}</Select.ItemText>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select>
    </ThestralUIProvider>
  )
  const b = await view.findByRole('option', { name: 'b' })
  fireEvent.mouseMove(b, { clientX: 10, clientY: 20 })
  expect(b).toHaveFocus()
})
