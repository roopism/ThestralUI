import { createStyledContext } from '@thestralui/core'

export const CheckboxStyledContext = createStyledContext<{
  active?: boolean
  disabled?: boolean
}>({
  active: false,
  disabled: false,
})
