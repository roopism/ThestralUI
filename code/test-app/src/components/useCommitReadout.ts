import { useLayoutEffect, useRef } from 'react'

// Publishing after commit avoids scheduling an extra render of the measured control.
export function useCommitReadout(control: string) {
  const count = useRef(0)
  const id = control + '-render-count'
  useLayoutEffect(() => {
    const output = document.getElementById(id)
    if (output) output.textContent = `renders: ${++count.current}`
  })
  return id
}
