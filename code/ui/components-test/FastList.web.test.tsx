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
