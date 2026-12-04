// Styled Select = the unstyled @thestralui/ui Select behavior primitive + the
// default v2-look skin, layered here in `thestralui`. Single skin definition; the
// shadcn registry item is generated from this file. Default chevron/check icons
// are dependency-free glyphs (see IconGlyph) so `thestralui` stays lean and native-
// bundleable — no react-native-svg pulled into the core package. Consumers can
// pass their own icon components as children of the icon parts.
//
// Sizing is preset-based: `size` is one of xs sm md lg xl (default md), owned
// inline here like every other skin.
import {
  type ComponentSize,
  createStyledContext,
  type GetProps,
  styled,
  withStaticProperties,
} from '@thestralui/core'
import {
  Select as SelectBehavior,
  SelectNativeComponentContext,
  type SelectProps as SelectBehaviorProps,
  type SelectScopedProps,
} from '@thestralui/select'
import { SizableText } from '@thestralui/text'

const IconGlyph = styled(SizableText, {
  displayName: 'SelectIconGlyph',
  color: 'color',
  fontSize: 16,
  lineHeight: 1,
  userSelect: 'none',
})

export type SelectSize = ComponentSize | boolean

const SelectContext = createStyledContext<{ size?: SelectSize; disabled?: boolean }>({
  size: 'md',
  disabled: undefined,
})

const selectFrameSize = {
  xs: { paddingInline: '2', paddingBlock: '1', borderRadius: 'sm', gap: '1' },
  sm: { paddingInline: '3', paddingBlock: '1.5', borderRadius: 'md', gap: '1.5' },
  md: { paddingInline: '4', paddingBlock: '2', borderRadius: 'md', gap: '2' },
  lg: { paddingInline: '6', paddingBlock: '2', borderRadius: 'md', gap: '2' },
  xl: { paddingInline: '8', paddingBlock: '2.5', borderRadius: 'lg', gap: '2.5' },
} as const

const selectTextSize = {
  xs: { fontSize: 'xs', lineHeight: 'xs' },
  sm: { fontSize: 'sm', lineHeight: 'sm' },
  md: { fontSize: 'sm', lineHeight: 'sm' },
  lg: { fontSize: 'base', lineHeight: 'base' },
  xl: { fontSize: 'lg', lineHeight: 'lg' },
} as const

const selectTextSizing = {
  variants: { size: { ...selectTextSize, true: selectTextSize.md } },
  defaultVariants: { size: 'md' },
} as const

const selectItemSize = {
  xs: { gap: '1', paddingHorizontal: '2', paddingVertical: '1' },
  sm: { gap: '1.5', paddingHorizontal: '3', paddingVertical: '1.5' },
  md: { gap: '2', paddingHorizontal: '4', paddingVertical: '2' },
  lg: { gap: '2', paddingHorizontal: '6', paddingVertical: '2' },
  xl: { gap: '2.5', paddingHorizontal: '8', paddingVertical: '2.5' },
} as const

// appearance: none drops the platform arrow, so the skin draws its own chevron:
// two 5px gradient strokes in currentColor (it follows the theme), centered in
// where the trigger's 16px icon sits, one 16px box in from the inline padding
const nativeChevronStroke = (angle: number) =>
  `linear-gradient(${angle}deg, transparent calc(50% - 0.75px), currentColor calc(50% - 0.75px) calc(50% + 0.75px), transparent calc(50% + 0.75px))`

// A native select ignores line height, so match the trigger height explicitly.
function nativeSelectSize(size: keyof typeof selectFrameSize, height: number) {
  const frame = selectFrameSize[size]
  const padding = Number(frame.paddingInline) * 4
  const center = padding + 8
  return {
    ...frame,
    ...selectTextSize[size],
    height,
    paddingRight: padding + 20,
    backgroundPosition: `calc(100% - ${center - 0.25}px) 50%, calc(100% - ${center - 4.75}px) 50%`,
  }
}

const selectNativeSize = {
  xs: nativeSelectSize('xs', 26),
  sm: nativeSelectSize('sm', 34),
  md: nativeSelectSize('md', 38),
  lg: nativeSelectSize('lg', 42),
  xl: nativeSelectSize('xl', 50),
} as const

const SelectNative = styled(SizableText, {
  displayName: 'SelectNative',
  render: 'select',
  backgroundColor: 'background hover:background-hover disabled:background/45',
  borderColor: 'border-color disabled:border-color-disabled',
  borderWidth: 1,
  color: 'color disabled:placeholder-color',
  outlineWidth: 0,
  userSelect: 'none',
  backgroundImage: `${nativeChevronStroke(45)}, ${nativeChevronStroke(-45)}`,
  backgroundRepeat: 'no-repeat',
  backgroundSize: '5px 5px',
  variants: {
    size: {
      ...selectNativeSize,
      true: selectNativeSize.md,
    },
  } as const,
  defaultVariants: { size: 'md' },
})

export const SelectTrigger = styled(SelectBehavior.Trigger, {
  context: SelectContext,
  displayName: 'SelectTrigger',
  width: '100%',
  maxWidth: '100%',
  overflow: 'hidden',
  flexWrap: 'nowrap',
  backgroundColor:
    'background hover:background-hover press:background-press disabled:background/45',
  borderColor: 'border-color hover:border-color-hover disabled:border-color-disabled',
  borderWidth: 1,
  justifyContent: 'space-between',
  outlineColor: 'focus-visible:outline-color disabled:border-color-disabled',
  outlineStyle: 'focus-visible:solid',
  outlineWidth: 'focus-visible:2px',
  variants: {
    size: {
      ...selectFrameSize,
      true: selectFrameSize.md,
    },
  } as const,
  defaultVariants: { size: 'md' },
})

export const SelectValue = styled(SelectBehavior.Value, {
  context: SelectContext,
  displayName: 'SelectValue',
  color: 'color disabled:placeholder-color',
  ellipsis: true,
  ...selectTextSizing,
})

export const SelectIcon = styled(SelectBehavior.Icon, {
  context: SelectContext,
  displayName: 'SelectIcon',
  marginLeft: 'auto',
  children: <IconGlyph>▾</IconGlyph>,
})

export const SelectGroup = styled(SelectBehavior.Group, {
  displayName: 'SelectGroup',
  width: '100%',
})

export const SelectLabel = styled(SelectBehavior.Label, {
  context: SelectContext,
  displayName: 'SelectLabel',
  color: 'color-10',
  fontWeight: '600',
  paddingHorizontal: 10,
  paddingVertical: 6,
  ...selectTextSizing,
})

export const SelectItem = styled(SelectBehavior.Item, {
  context: SelectContext,
  displayName: 'SelectItem',
  width: '100%',
  maxWidth: '100%',
  overflow: 'hidden',
  flexWrap: 'nowrap',
  justifyContent: 'space-between',
  cursor: 'default',
  outlineOffset: -1,
  borderRadius: 6,
  backgroundColor: 'hover:background-hover press:background-press focus:background-focus',
  outlineColor: 'focus-visible:outline-color disabled:border-color-disabled',
  outlineStyle: 'focus-visible:solid',
  outlineWidth: 'focus-visible:1px',
  variants: {
    size: {
      ...selectItemSize,
      true: selectItemSize.md,
    },
  } as const,
  defaultVariants: { size: 'md' },
})

export const SelectItemText = styled(SelectBehavior.ItemText, {
  context: SelectContext,
  displayName: 'SelectItemText',
  color: 'color',
  userSelect: 'none',
  ellipsis: true,
  ...selectTextSizing,
})

export const SelectItemIndicator = styled(SelectBehavior.ItemIndicator, {
  displayName: 'SelectItemIndicator',
  alignItems: 'center',
  justifyContent: 'center',
  marginLeft: 'auto',
  children: <IconGlyph fontSize={14}>✓</IconGlyph>,
})

export const SelectIndicator = styled(SelectBehavior.Indicator, {
  displayName: 'SelectIndicator',
  backgroundColor: 'background-focus',
  borderRadius: 6,
})

export const SelectViewport = styled(SelectBehavior.Viewport, {
  displayName: 'SelectViewport',
  backgroundColor: 'background',
  borderColor: 'border-color',
  borderRadius: '5',
  borderWidth: 1,
  maxHeight: 300,
  padding: 4,
  boxShadow: '0 12px 28px rgba(0, 0, 0, 0.2)',
})

export const SelectScrollUpButton = styled(SelectBehavior.ScrollUpButton, {
  displayName: 'SelectScrollUpButton',
  alignItems: 'center',
  backgroundColor: 'background',
  height: 28,
  justifyContent: 'center',
  children: <IconGlyph>▴</IconGlyph>,
})

export const SelectScrollDownButton = styled(SelectBehavior.ScrollDownButton, {
  displayName: 'SelectScrollDownButton',
  alignItems: 'center',
  backgroundColor: 'background',
  height: 28,
  justifyContent: 'center',
  children: <IconGlyph>▾</IconGlyph>,
})

export const SelectSeparator = styled(SelectBehavior.Separator, {
  displayName: 'SelectSeparator',
  backgroundColor: 'border-color',
  height: 1,
  marginVertical: 4,
})

export type SelectRootProps<
  Value extends string,
  Multiple extends boolean | undefined = false,
> = Omit<SelectScopedProps<SelectBehaviorProps<Value, Multiple>>, 'size'> & {
  size?: SelectSize
}

export function SelectRoot<
  Value extends string = string,
  Multiple extends boolean | undefined = false,
>({ size = true, ...props }: SelectRootProps<Value, Multiple>) {
  return (
    <SelectNativeComponentContext.Provider value={SelectNative}>
      <SelectContext.Provider size={size}>
        <SelectBehavior.Root<Value, Multiple> size={size} {...props} />
      </SelectContext.Provider>
    </SelectNativeComponentContext.Provider>
  )
}

export const selectParts = {
  Adapt: SelectBehavior.Adapt,
  Content: SelectBehavior.Content,
  FocusScope: SelectBehavior.FocusScope,
  Group: SelectGroup,
  Icon: SelectIcon,
  Indicator: SelectIndicator,
  Item: SelectItem,
  ItemIndicator: SelectItemIndicator,
  ItemText: SelectItemText,
  Label: SelectLabel,
  ScrollDownButton: SelectScrollDownButton,
  ScrollUpButton: SelectScrollUpButton,
  Separator: SelectSeparator,
  Trigger: SelectTrigger,
  Value: SelectValue,
  Viewport: SelectViewport,
}

export const Select = withStaticProperties(SelectRoot, {
  Root: SelectRoot,
  ...selectParts,
})
