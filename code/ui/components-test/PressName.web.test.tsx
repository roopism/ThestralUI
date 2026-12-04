import '@testing-library/jest-dom'
import { getDefaultThestralUIConfig } from '@thestralui/config-default'
import {
  createThestralUI,
  MessageProvider,
  ThestralUIProvider,
  View,
} from '@thestralui/core'
import { Dialog } from '@thestralui/dialog'
import { Select } from '@thestralui/select'
import { fireEvent, render } from '@testing-library/react'
import { expect, test, vi } from 'vitest'

const config = createThestralUI(getDefaultThestralUIConfig('web'))

test('a pressable view exposes its computed name and keyboard activation', () => {
  const onPress = vi.fn()
  const page = render(
    <ThestralUIProvider config={config} defaultTheme="light">
      <View onPress={onPress}>
        <span>Plan trip</span>
      </View>
    </ThestralUIProvider>
  )
  const button = page.getByRole('button', { name: 'Plan trip' })
  fireEvent.keyDown(button, { key: 'Enter' })
  expect(onPress).toHaveBeenCalledTimes(1)
})

test('a slotted press host preserves its name and native link semantics', () => {
  const onPress = vi.fn()
  const page = render(
    <ThestralUIProvider config={config} defaultTheme="light">
      <View asChild onPress={onPress}>
        <span>Save place</span>
      </View>
      <View render={<span />} onPress={onPress}>
        View stays
      </View>
      <View asChild onPress={onPress}>
        <a href="#map">Open map</a>
      </View>
    </ThestralUIProvider>
  )
  const button = page.getByRole('button', { name: 'Save place' })
  fireEvent.keyDown(button, { key: 'Enter' })
  expect(onPress).toHaveBeenCalledTimes(1)
  expect(page.getByRole('button', { name: 'View stays' })).toBeVisible()
  expect(page.getByRole('link', { name: 'Open map' })).toBeVisible()
})

test('a custom close caption names its host and a custom glyph uses the localized fallback', () => {
  function Caption() {
    return <span>Finish booking</span>
  }
  function Glyph() {
    return <svg aria-hidden />
  }
  const page = render(
    <ThestralUIProvider config={config} defaultTheme="light">
      <MessageProvider messages={{ 'dialog.close': 'Close panel' }}>
        <Dialog open>
          <Dialog.Close>
            <Caption />
          </Dialog.Close>
          <Dialog.Close>
            <Glyph />
          </Dialog.Close>
          <Dialog.Close aria-label="Leave booking">
            <Caption />
          </Dialog.Close>
        </Dialog>
      </MessageProvider>
    </ThestralUIProvider>
  )
  for (const name of ['Finish booking', 'Close panel', 'Leave booking']) {
    expect(page.getByRole('button', { name })).toBeVisible()
  }
})

test('a select trigger uses its contents, explicit label, or associated HTML label', () => {
  const page = render(
    <ThestralUIProvider config={config} defaultTheme="light">
      <Select>
        <Select.Trigger>
          <Select.Value placeholder="Pick an outing" />
        </Select.Trigger>
      </Select>
      <Select>
        <Select.Trigger aria-label="Distance">
          <Select.Value placeholder="Pick a distance" />
        </Select.Trigger>
      </Select>
      <Select>
        <Select.Trigger asChild>
          <button type="button" data-testid="route-trigger">
            Choose route
          </button>
        </Select.Trigger>
      </Select>
      <label htmlFor="travel">Travel mode</label>
      <Select id="travel">
        <Select.Trigger>
          <Select.Value placeholder="Pick a mode" />
        </Select.Trigger>
      </Select>
    </ThestralUIProvider>
  )
  expect(page.getByRole('combobox', { name: 'Choose route' })).toBe(
    page.getByTestId('route-trigger')
  )
  for (const name of ['Pick an outing', 'Distance', 'Travel mode']) {
    expect(page.getByRole('combobox', { name })).toBeVisible()
  }
})
