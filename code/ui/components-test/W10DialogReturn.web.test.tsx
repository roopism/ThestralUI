import '@testing-library/jest-dom'
import { getDefaultThestralUIConfig } from '@thestralui/config-default'
import { createThestralUI, ThestralUIProvider } from '@thestralui/core'
import { FocusScope } from '@thestralui/focus-scope'
import { cleanup, fireEvent, render, waitFor, within } from '@testing-library/react'
import { useState } from 'react'
import { Button, Dialog } from 'thestralui'
import { afterEach, expect, test } from 'vitest'

const config = createThestralUI(getDefaultThestralUIConfig())
afterEach(cleanup)

function Fixture({ removeOpener = false }) {
  const [open, setOpen] = useState(false)
  const [first, setFirst] = useState(true)
  return (
    <ThestralUIProvider config={config} defaultTheme="light">
      <button type="button">Previous</button>
      <Dialog open={open} onOpenChange={setOpen}>
        {first && (
          <Dialog.Trigger asChild>
            <Button>First opener</Button>
          </Dialog.Trigger>
        )}
        {!removeOpener && (
          <Dialog.Trigger asChild>
            <Button>Second opener</Button>
          </Dialog.Trigger>
        )}
        <Dialog.Portal>
          <Dialog.Content>
            <Dialog.Title>Settings</Dialog.Title>
            <Dialog.Description>Project preferences</Dialog.Description>
            <Button
              onPress={() => {
                if (removeOpener) setFirst(false)
                setOpen(false)
              }}
            >
              Close
            </Button>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog>
    </ThestralUIProvider>
  )
}

test('restores focus to each pointer opener even when another trigger mounted last', async () => {
  const view = render(<Fixture />)
  for (const name of ['First opener', 'Second opener']) {
    const opener = view.getByRole('button', { name })
    view.getByRole('button', { name: 'Previous' }).focus()
    fireEvent.click(opener)
    const close = await view.findByRole('button', { name: 'Close' })
    await waitFor(() => expect(close).toHaveFocus())
    fireEvent.click(close)
    await waitFor(() => expect(opener).toHaveFocus())
  }
})

test('returns to the prior focus when a modal removes its opener while closing', async () => {
  const view = render(<Fixture removeOpener />)
  const previous = view.getByRole('button', { name: 'Previous' })
  previous.focus()
  fireEvent.click(view.getByRole('button', { name: 'First opener' }))
  const close = await view.findByRole('button', { name: 'Close' })
  await waitFor(() => expect(close).toHaveFocus())
  fireEvent.click(close)
  expect(view.queryByRole('button', { name: 'First opener' })).toBeNull()
  await waitFor(() => expect(previous).toHaveFocus())
})

test('simultaneous sibling dismissal respects focus ownership in both opening orders', async () => {
  function Siblings() {
    const [open, setOpen] = useState<string[]>([])
    return (
      <ThestralUIProvider config={config} defaultTheme="light">
        {['First', 'Second'].map((name) => (
          <Dialog
            key={name}
            modal={false}
            open={open.includes(name)}
            onOpenChange={(next) =>
              setOpen((previous) =>
                next ? [...previous, name] : previous.filter((entry) => entry !== name)
              )
            }
          >
            <Dialog.Trigger asChild>
              <Button>{name} opener</Button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content onInteractOutside={(event) => event.cancel()}>
                <Dialog.Title>{name}</Dialog.Title>
                <Dialog.Description>{name} settings</Dialog.Description>
                <Button onPress={() => setOpen([])}>Close both</Button>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog>
        ))}
      </ThestralUIProvider>
    )
  }
  const view = render(<Siblings />)
  for (const [older, newer] of [
    ['First', 'Second'],
    ['Second', 'First'],
  ]) {
    fireEvent.click(view.getByRole('button', { name: older + ' opener' }))
    const first = await view.findByRole('dialog', { name: older })
    await waitFor(() => expect(within(first).getByRole('button')).toHaveFocus())
    const opener = view.getByRole('button', { name: newer + ' opener' })
    fireEvent.click(opener)
    const second = await view.findByRole('dialog', { name: newer })
    const close = within(second).getByRole('button')
    await waitFor(() => expect(close).toHaveFocus())
    fireEvent.click(close)
    await waitFor(() => expect(opener).toHaveFocus())
  }
})

test('a trapped focus scope wraps Option+Tab like Tab, as Safari users move with it', () => {
  const view = render(
    <ThestralUIProvider config={config} defaultTheme="light">
      <FocusScope trapped loop>
        <div>
          <button type="button">First</button>
          <button type="button">Last</button>
        </div>
      </FocusScope>
    </ThestralUIProvider>
  )
  const first = view.getByRole('button', { name: 'First' })
  const last = view.getByRole('button', { name: 'Last' })
  last.focus()
  fireEvent.keyDown(last, { key: 'Tab', altKey: true })
  expect(first).toHaveFocus()
  fireEvent.keyDown(first, { key: 'Tab', altKey: true, shiftKey: true })
  expect(last).toHaveFocus()
})
