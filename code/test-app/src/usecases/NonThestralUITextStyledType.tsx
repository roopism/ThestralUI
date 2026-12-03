import { GetBaseStyles, GetVariantProps, styled } from '@thestralui/web'

const SomeNonThestralUITextComponent = (props: {}) => {
  return null
}

export const SomeTextComponent = styled(
  SomeNonThestralUITextComponent,
  {
    color: 'background',
    variants: {
      foo: {
        true: {
          // making sure this has color
          color: 'background',
        },
      },
    } as const,
  },

  { isText: true }
)
