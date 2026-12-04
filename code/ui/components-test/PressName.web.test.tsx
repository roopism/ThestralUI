import '@testing-library/jest-dom'
import { getDefaultThestralUIConfig } from '@thestralui/config-default'
import { createThestralUI, ThestralUIProvider, View } from '@thestralui/core'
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
      <label htmlFor="travel">Travel mode</label>
      <Select id="travel">
        <Select.Trigger>
          <Select.Value placeholder="Pick a mode" />
        </Select.Trigger>
      </Select>
    </ThestralUIProvider>
  )
  for (const name of ['Pick an outing', 'Distance', 'Travel mode']) {
    expect(page.getByRole('combobox', { name })).toBeVisible()
  }
})
