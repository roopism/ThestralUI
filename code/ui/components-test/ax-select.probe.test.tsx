import '@testing-library/jest-dom'
import { defaultConfig } from '@thestralui/config/v6'
import { ThestralUIProvider, createThestralUI } from '@thestralui/core'
import { fireEvent, render, waitFor, within } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import TrailingActionsCase, {
  region,
  subtitle,
  title,
} from '../../../scripts/gates/i18n/TrailingActionsCase'

const config = createThestralUI(defaultConfig)

afterEach(() => vi.unstubAllGlobals())

test('mounted controls switch layout at AX5, retain their actions and restore the default layout', async () => {
  vi.stubGlobal('ResizeObserver', class {
    observe() {}
    unobserve() {}
    disconnect() {}
  })
  Element.prototype.scrollIntoView ??= () => {}
  const root = document.documentElement
  const originalFontSize = root.style.fontSize
  const stylesheet = document.createElement('style')
  stylesheet.textContent = config.getCSS()
  document.head.appendChild(stylesheet)
  const view = render(
    <ThestralUIProvider disableInjectCSS config={config} defaultTheme="light">
      <TrailingActionsCase />
    </ThestralUIProvider>
  )
  const trip = view.getByTestId('trip')
  const tabs = view.getByRole('tablist')
  const trigger = view.getByRole('combobox')
  const result = view.getByTestId('result')
  const showToast = view.getByRole('button', { name: 'Show toast' })
  try {
    fireEvent.click(showToast)
    const keep = view.getByRole('button', { name: 'Keep my draft' })
    const actions = keep.parentElement!
    for (const scale of [1, 3.571, 1]) {
      root.style.fontSize = `${scale * 16}px`
      const enlarged = scale > 1
      await waitFor(() => {
        const direction = enlarged ? 'column' : 'row'
        for (const frame of [trip, view.getByTestId('footer'), actions]) {
          expect(getComputedStyle(frame).flexDirection).toBe(direction)
        }
        expect(getComputedStyle(tabs).flexWrap === 'wrap').toBe(enlarged)
        for (const label of [
          within(trip).getByText(title),
          within(trip).getByText(subtitle),
          view.getByText('Read the trip plan with the group'),
          view.getByTestId('value'),
        ]) {
          expect(getComputedStyle(label).whiteSpace === 'nowrap').toBe(!enlarged)
        }
      })
      expect(view.getByTestId('chevron')).toBeVisible()
      fireEvent.keyDown(trigger, { key: 'Enter' })
      const option = await view.findByRole('option', { name: region })
      expect(view.getByTestId('selected')).toBeVisible()
      console.log('sheets', document.querySelectorAll('style').length, document.adoptedStyleSheets?.length, [...document.querySelectorAll('style')].map((style)=>[style.getAttributeNames(),style.id,style.sheet?.cssRules.length, style.textContent?.length]))
      console.log(JSON.stringify(Array.from(document.styleSheets,(s,i)=>{let n=0;return [i,Array.from(s.cssRules,r=>{n++;return r.cssText.includes('_ws-768898162')||r.cssText.startsWith('.is_Text')?[n,r.cssText.slice(0,1400)]:null}).filter(Boolean)]}).filter((x)=>x[1].length)))
      console.log('Live option', scale, option.outerHTML, getComputedStyle(within(option).getByText(region)).whiteSpace, getComputedStyle(view.getByTestId('value')).whiteSpace)
      expect(getComputedStyle(within(option).getByText(region)).whiteSpace === 'nowrap').toBe(!enlarged)
      fireEvent.keyDown(option, { key: 'Enter' })
      await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'false'))
    }
    fireEvent.click(within(trip).getByRole('button', { name: 'Edit' }))
    expect(result).toHaveTextContent('Edited')
    fireEvent.click(view.getByRole('button', { name: 'Send plan' }))
    expect(result).toHaveTextContent('Sent')
    const nearby = within(tabs).getByRole('tab', { name: 'Nearby' })
    fireEvent.click(nearby)
    expect(nearby).toHaveAttribute('aria-selected', 'true')
    fireEvent.click(keep)
    expect(result).toHaveTextContent('Kept')
    await waitFor(() => expect(keep).not.toBeInTheDocument())
    fireEvent.click(showToast)
    fireEvent.click(view.getByRole('button', { name: 'Send the trip plan' }))
    expect(result).toHaveTextContent('Shared')
  } finally {
    view.unmount()
    stylesheet.remove()
    root.style.fontSize = originalFontSize
  }
})
