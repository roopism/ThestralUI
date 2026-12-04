import { getDefaultThestralUIConfig } from '@thestralui/config-default'
import { createThestralUI, ThestralUIProvider } from '@thestralui/core'
import { Menu } from '@thestralui/menu'
import { render, waitFor } from '@testing-library/react'
import { expect, test } from 'vitest'

const config = createThestralUI(getDefaultThestralUIConfig())

test('the menubar wraps at AX5 and keeps the focused trigger through text size changes', async () => {
  const root = document.documentElement
  const original = root.style.fontSize
  const { getByRole, unmount } = render(
    <ThestralUIProvider config={config} defaultTheme="light">
      <Menu.TriggerGroup>
        <button>Account settings</button>
        <button>Notification preferences</button>
      </Menu.TriggerGroup>
    </ThestralUIProvider>
  )
  try {
    const bar = getByRole('menubar')
    const trigger = getByRole('button', { name: 'Notification preferences' })
    trigger.focus()
    root.style.fontSize = '57.136px'
    await waitFor(() => expect(getComputedStyle(bar).flexWrap).toBe('wrap'))
    root.style.fontSize = '16px'
    await waitFor(() => expect(getComputedStyle(bar).flexWrap).toBe('nowrap'))
    expect(document.activeElement).toBe(trigger)
  } finally {
    unmount()
    root.style.fontSize = original
  }
})
