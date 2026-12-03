import { render } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { AnimatePresence } from '../animate-presence/src/AnimatePresence'
import { LayoutGroupContext } from '../animate-presence/src/LayoutGroupContext'

test('passThrough can be toggled while the visible child changes', () => {
  const onExitComplete = vi.fn()
  const children = (key: string, passThrough: boolean) => (
    <AnimatePresence passThrough={passThrough} onExitComplete={onExitComplete}>
      <span key={key}>{key}</span>
    </AnimatePresence>
  )
  const view = render(children('first', false))
  view.rerender(children('second', true))
  expect(view.container.textContent).toBe('second')
  view.rerender(children('third', false))
  expect(view.container.textContent).toBe('third')
  expect(onExitComplete).not.toHaveBeenCalled()
})

test('an updated layout group receives the next completed exit', () => {
  const forceRender = vi.fn()
  const group = (update: VoidFunction | undefined, visible: boolean) => (
    <LayoutGroupContext.Provider value={{ forceRender: update }}>
      <AnimatePresence>{visible && <span key="item">item</span>}</AnimatePresence>
    </LayoutGroupContext.Provider>
  )
  const view = render(group(undefined, true))
  view.rerender(group(forceRender, true))
  view.rerender(group(forceRender, false))
  expect(forceRender).toHaveBeenCalledOnce()
  expect(view.container.textContent).toBe('')
})
