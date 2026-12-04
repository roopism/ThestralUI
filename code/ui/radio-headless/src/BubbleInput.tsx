import React from 'react'
import { usePrevious } from '@thestralui/use-previous'

interface BubbleInputProps extends Omit<React.HTMLProps<HTMLInputElement>, 'checked'> {
  checked: boolean
  bubbles: boolean
  isHidden?: boolean
  accentColor?: string
}

export const BubbleInput = (props: BubbleInputProps) => {
  const { checked, bubbles = true, isHidden, accentColor, ...inputProps } = props
  const ref = React.useRef<HTMLInputElement>(null)
  const prevChecked = usePrevious(checked)

  // Bubble checked change to parents (e.g form change event)
  React.useEffect(() => {
    if (prevChecked === checked) return
    const input = ref.current!
    const setChecked = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      'checked'
    )?.set
    if (setChecked) {
      setChecked.call(input, checked)
      input.dispatchEvent(new Event('click', { bubbles }))
    }
  }, [prevChecked, checked, bubbles])

  return (
    <input
      type="radio"
      defaultChecked={checked}
      {...inputProps}
      tabIndex={-1}
      ref={ref}
      aria-hidden={isHidden}
      style={{
        ...(isHidden
          ? {
              position: 'absolute',
              pointerEvents: 'none',
              opacity: 0,
              margin: 0,
            }
          : {
              appearance: 'auto',
              accentColor,
            }),

        ...props.style,
      }}
    />
  )
}
