// Styled Input/TextArea = the unstyled @thestralui/ui Input/TextArea behavior
// primitives + the default v2-look skin (theme palette, border, background, font
// family, hover/focus color styling, and the size table), layered here in
// `thestralui`. The behavior primitives keep only structural resets. Single skin
// definition; the shadcn registry item is generated from this file.
import {
  type ComponentSize,
  createStyledHOC,
  type GetProps,
  isWeb,
  styled,
  Theme,
} from '@thestralui/core'
import { Input as UiInput, TextArea as UiTextArea } from '@thestralui/input'

export type InputSize = ComponentSize | boolean

function fieldSize(
  paddingInline: '2' | '3' | '4' | '6' | '8',
  paddingBlock: '1' | '1.5' | '2' | '2.5',
  borderRadius: 'sm' | 'md' | 'lg',
  fontSize: 'xs' | 'sm' | 'base' | 'lg'
) {
  return {
    paddingInline,
    paddingBlock,
    borderRadius,
    fontSize,
    lineHeight: isWeb ? fontSize : undefined,
  }
}

const inputSize = {
  xs: fieldSize('2', '1', 'sm', 'xs'),
  sm: fieldSize('3', '1.5', 'md', 'sm'),
  md: fieldSize('4', '2', 'md', 'sm'),
  lg: fieldSize('6', '2', 'md', 'base'),
  xl: fieldSize('8', '2.5', 'lg', 'lg'),
} as const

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
    size: {
      ...inputSize,
      true: inputSize.md,
    },
  },
  defaultVariants: {
    size: 'md',
  },
} as const

const InputFrame = styled(UiInput, {
  displayName: 'Input',
  className: 'is_Input',
  ...inputSkin,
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
