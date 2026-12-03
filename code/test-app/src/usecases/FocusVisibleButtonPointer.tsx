import { Button } from 'thestralui'

export function FocusVisibleButtonPointer() {
  return (
    <Button
      id="focus-visible-button"
      borderWidth="1px focus-visible:2px"
      aria-label="Pointer focus"
    >
      Inspect pointer focus
    </Button>
  )
}
