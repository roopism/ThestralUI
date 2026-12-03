import { Text, Theme, styled } from 'thestralui'

const Tag = styled(Text, {
  color: 'color',
  variants: {
    active: { true: { color: 'color-10' } },
  } as const,
})

export function StyledVariantTextColor() {
  return (
    <>
      <Theme name="blue">
        <Tag testID="default-flat">default-flat</Tag>
        <Tag testID="active-flat" active>
          active-flat
        </Tag>

        {/* @ts-ignore */}
        <Tag forceNoFlat testID="default">
          default
        </Tag>
        {/* @ts-ignore */}
        <Tag forceNoFlat testID="active" active>
          active
        </Tag>
      </Theme>
    </>
  )
}
