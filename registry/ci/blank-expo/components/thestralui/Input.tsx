// Styled Input/TextArea = the unstyled @thestralui/ui Input/TextArea behavior
// primitives + the default v2-look skin (theme palette, border, background, font
// family, hover/focus color styling, and the size table), layered here in
// `thestralui`. The behavior primitives keep only structural resets. Single skin
// definition; the shadcn registry item is generated from this file.
import {
  type ComponentSize,
  createStyledHOC,
  defaultSizing,
  type GetProps,
  isWeb,
  styled,
  Theme,
} from '@thestralui/core'
import { Input as UiInput, TextArea as UiTextArea } from '@thestralui/input'

export type InputSize = ComponentSize | boolean

type NamedSize = keyof typeof defaultSizing.sizes

function fieldPreset(size: unknown) {
  const key = size === true ? 'md' : size
  return typeof key === 'string' ? defaultSizing.sizes[key as NamedSize] : undefined
}

const fieldSize = styled.dynamic<NamedSize | boolean>((value) => {
  const preset = fieldPreset(value)
  if (!preset?.fontSize) return
  const { paddingInline, paddingBlock, radius, fontSize } = preset
  return {
    paddingInline,
    paddingBlock,
    borderRadius: radius,
    fontSize,
    lineHeight: isWeb ? fontSize : undefined,
  }
})

const inputSkin = {
  fontFamily: 'body',
  lineHeight: isWeb ? 'sm' : undefined,
  color: 'color disabled:placeholder-color',
  placeholderTextColor: 'placeholder-color',
  backgroundColor: 'background disabled:background/45',
  borderColor:
    'border-color hover:border-color-hover focus:border-color-focus disabled:border-color-disabled',
  borderWidth: 1,
  outlineColor: 'focus-visible:outline-color disabled:border-color-disabled',
  outlineWidth: 'focus-visible:2px',
  outlineStyle: 'focus-visible:solid',
  variants: {
    size: fieldSize,
  },
  defaultVariants: {
    size: 'md',
  },
} as const

const customFieldBox =
  /^(?:style|boxSizing|fontSize|p[xytrbl]?|b[trbl]?w)$|^padding|^border(?!.*(?:Color|Radius)$)|^\$|Style$/

const InputFrame = styled(UiInput, {
  displayName: 'Input',
  className: 'is_Input',
  ...inputSkin,
}).resolve((props, env) => {
  // Native text fields can reserve more height than one specified line.
  // Preserve intrinsic sizing for rows and author-defined boxes.
  if (
    !isWeb ||
    props.multiline ||
    (props.rows ?? 0) > 1 ||
    (props.numberOfLines ?? 0) > 1 ||
    (props.className && props.className !== 'is_Input')
  )
    return
  for (const key in props) {
    if (customFieldBox.test(key)) return
  }
  const padding = fieldPreset(props.size)?.paddingBlock
  const inset = padding && env.tokens.space[padding]?.variable
  if (inset) return { height: `calc(1lh + 2 * ${inset} + 2px)` }
})

const TextAreaFrame = styled(UiTextArea, {
  displayName: 'TextArea',
  className: 'is_TextArea',
  ...inputSkin,
})

export const Input = createStyledHOC(InputFrame, function Input(props, ref) {
  return (
    <Theme name="Input">
      <InputFrame ref={ref} {...props} />
    </Theme>
  )
})

export const TextArea = createStyledHOC(TextAreaFrame, function TextArea(props, ref) {
  return (
    <Theme name="TextArea">
      <TextAreaFrame ref={ref} {...props} />
    </Theme>
  )
})

export type InputProps = GetProps<typeof Input>
export type TextAreaProps = GetProps<typeof TextArea>
