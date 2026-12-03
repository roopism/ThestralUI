import type { RefObject } from 'react'
import { useEffect, useState } from 'react'
import type { ThestralUIElement } from 'thestralui'

/** focus target element when trigger element is focused */
export const useForwardFocus = (target: RefObject<ThestralUIElement | null>) => {
  const [focused, setFocused] = useState(false)
  useEffect(() => {
    if (focused && target.current) {
      target.current.focus()
    }
  }, [focused])
  /** apply this object on focus trigger element */
  return {
    onFocus: () => {
      setFocused(true)
    },
    onBlur: () => {
      setFocused(false)
    },
    tabIndex: 0,
  }
}
