import { getDefaultThestralUIConfig } from '@thestralui/config-default'
import { ThestralUIProvider, createThestralUI } from '@thestralui/core'
import { fireEvent, render } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { FastList } from '../fast-list/src/FastList'

const config = createThestralUI(getDefaultThestralUIConfig())
const rows = ['A', 'B', 'C']
const renderItem = ({ item }: { item: string }) => <button type="button">{item}</button>
const keyExtractor = (item: string) => item
const touch = (x: number, y: number) => ({ identifier: 1, clientX: x, clientY: y })

test('a downward pull from the start refreshes once and respects the controlled state', () => {
  const onRefresh = vi.fn()
  function list(refreshing = false, horizontal = false) {
    return (
      <ThestralUIProvider config={config} defaultTheme="dark">
        <FastList
          data={rows}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          accessibilityLabel="Results"
          horizontal={horizontal}
          style={{ height: 96, width: 180 }}
          onRefresh={onRefresh}
          refreshing={refreshing}
        />
      </ThestralUIProvider>
    )
  }
  const view = render(list())
  const scroller = view.getByLabelText('Results')
  function pull(x: number, y: number) {
    fireEvent.touchStart(scroller, { touches: [touch(0, 0)] })
    fireEvent.touchEnd(scroller, { changedTouches: [touch(x, y)] })
  }
  expect(scroller.style.colorScheme).toBe('dark')
  pull(2, 95)
  expect(onRefresh).toHaveBeenCalledTimes(1)
  pull(70, 10)
  pull(0, 12)
  scroller.scrollTop = 30
  pull(0, 95)
  scroller.scrollTop = 0
  fireEvent.touchStart(scroller, { touches: [touch(0, 0)] })
  fireEvent.touchCancel(scroller)
  fireEvent.touchEnd(scroller, { changedTouches: [touch(0, 95)] })
  view.rerender(list(true))
  expect(scroller.getAttribute('aria-busy')).toBe('true')
  pull(0, 95)
  view.rerender(list(false, true))
  pull(0, 95)
  expect(onRefresh).toHaveBeenCalledTimes(1)
})

test.each(['rtl', 'ltr'] as const)(
  'the trailing separator follows a changed %s row count',
  async (dir) => {
    // Supply viewport dimensions to the real recycler in jsdom.
    const bounds = vi
      .spyOn(Element.prototype, 'getBoundingClientRect')
      .mockReturnValue(new DOMRect(0, 0, 180, 60))
    const separator = ({ leadingItem }: { leadingItem: string }) => (
      <span role="separator" aria-label={leadingItem} />
    )
    function list(data: string[], direction = dir) {
      return (
        <ThestralUIProvider config={config} defaultTheme="light">
          <FastList
            horizontal
            dir={direction}
            data={data}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            getFixedItemSize={() => 60}
            ItemSeparatorComponent={separator}
          />
        </ThestralUIProvider>
      )
    }
    try {
      const view = render(list(rows))
      await view.findByRole('button', { name: 'C' })
      const separators = () =>
        view.getAllByRole('separator').map((el) => el.getAttribute('aria-label'))
      expect(separators()).toEqual(['A', 'B'])
      view.rerender(list([...rows, 'D']))
      await view.findByRole('button', { name: 'D' })
      expect(separators()).toEqual(['A', 'B', 'C'])
      view.rerender(list(rows.slice(0, 2)))
      expect(separators()).toEqual(['A'])
      const otherDirection = dir === 'rtl' ? 'ltr' : 'rtl'
      view.rerender(list(rows, otherDirection))
      const row = await view.findByRole('button', { name: 'A' })
      expect(row.closest('[dir]')?.getAttribute('dir')).toBe(otherDirection)
      view.unmount()
    } finally {
      bounds.mockRestore()
    }
  }
)
