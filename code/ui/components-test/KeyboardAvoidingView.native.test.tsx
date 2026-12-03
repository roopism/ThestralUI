import { useKeyboardVisible } from '@thestralui/use-keyboard-visible'
import { renderHook } from '@testing-library/react-native'
import { Keyboard } from 'react-native'
import { expect, test, vi } from 'vitest'

vi.mock('react-native', async (importOriginal) => {
  const native = await importOriginal<typeof import('react-native')>()
  return {
    ...native,
    Keyboard: {
      ...native.Keyboard,
      metrics: vi.fn(),
      addListener: vi.fn(() => ({ remove() {} })),
      scheduleLayoutAnimation: vi.fn(),
    },
  }
})

test('useKeyboardVisible recognizes an already open keyboard on mount', () => {
  vi.mocked(Keyboard.metrics).mockReturnValue({
    screenX: 0,
    screenY: 500,
    width: 390,
    height: 300,
  })

  expect(renderHook(useKeyboardVisible).result.current).toBe(true)
})
