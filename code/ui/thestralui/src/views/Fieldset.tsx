import type { GetProps } from '@thestralui/core'
import { styled } from '@thestralui/core'
import { YStack } from '@thestralui/stacks'

export const Fieldset = styled(YStack, {
  displayName: 'Fieldset',
  className: 'tm-fieldset',
  render: 'fieldset',

  // remove browser default styling
  display: 'flex',
  borderWidth: 0,

  variants: {
    horizontal: {
      true: {
        flexDirection: 'row',
        alignItems: 'center',
      },
    },
  } as const,
})

export type FieldsetProps = GetProps<typeof Fieldset>
