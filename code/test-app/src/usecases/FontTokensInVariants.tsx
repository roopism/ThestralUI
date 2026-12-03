import { Text as ThestralUIText, styled } from 'thestralui'

export const FontTokensInVariants = styled(ThestralUIText, {
  borderRadius: 100_000_000,

  variants: {
    type: {
      H1: {
        fontFamily: 'monospace',
        fontSize: '1',
      },
    },
  } as const,
})
