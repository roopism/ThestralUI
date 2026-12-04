'use client'

// Styled Select = the unstyled @thestralui/ui Select behavior primitive + the
// default v2-look skin, layered here in `thestralui`. Single skin definition; the
// shadcn registry item is generated from this file. Default chevron/check icons
// are dependency-free glyphs (see IconGlyph) so `thestralui` stays lean and native-
// bundleable — no react-native-svg pulled into the core package. Consumers can
// pass their own icon components as children of the icon parts.
//
// Sizing is preset-based: `size` is one of xs sm md lg xl (default md), owned
// inline here like every other skin.
import { labelTruncation } from '@thestralui/helpers-thestralui/labelTruncation'
import {
  type ComponentSize,
  createStyledContext,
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

export type SelectSize = ComponentSize | boolean

const SelectContext = createStyledContext<{ size?: SelectSize; disabled?: boolean }>({
  size: 'md',
  disabled: undefined,
})

type SelectSizeRecipe = [
  paddingInline: '2' | '3' | '4' | '6' | '8',
  paddingBlock: '1' | '1.5' | '2' | '2.5',
  borderRadius: 'sm' | 'md' | 'lg',
  fontSize: 'xs' | 'sm' | 'base' | 'lg',
  height: number,
]

function frameSize(
  paddingInline: SelectSizeRecipe[0],
  paddingBlock: SelectSizeRecipe[1],
  borderRadius: SelectSizeRecipe[2]
) {
  return { paddingInline, paddingBlock, borderRadius, gap: paddingBlock }
}

function textSize(fontSize: SelectSizeRecipe[3]) {
  return { fontSize, lineHeight: fontSize }
}

function selectSizing<Style extends object>(
  style: (...recipe: SelectSizeRecipe) => Style
) {
  const md = style('4', '2', 'md', 'sm', 38)
  return {
    variants: {
      size: {
        xs: style('2', '1', 'sm', 'xs', 26),
        sm: style('3', '1.5', 'md', 'sm', 34),
        md,
        lg: style('6', '2', 'md', 'base', 42),
        xl: style('8', '2.5', 'lg', 'lg', 50),
        true: md,
      },
    },
    defaultVariants: { size: 'md' },
  } as const
}

const selectTextSizing = selectSizing((_inline, _block, _radius, fontSize) =>
  textSize(fontSize)
)

// appearance: none drops the platform arrow, so the skin draws its own chevron:
// two 5px gradient strokes in currentColor (it follows the theme), centered in
// where the trigger's 16px icon sits, one 16px box in from the inline padding
const nativeChevronStroke = (angle: number) =>
  `linear-gradient(${angle}deg, transparent calc(50% - 0.75px), currentColor calc(50% - 0.75px) calc(50% + 0.75px), transparent calc(50% + 0.75px))`

// Use the trigger height as a floor so larger text can expand the native select.
const selectNativeSizing = selectSizing(
  (paddingInline, paddingBlock, radius, fontSize, height) => {
    const padding = Number(paddingInline) * 4
    const center = padding + 8
    return {
      ...frameSize(paddingInline, paddingBlock, radius),
      ...textSize(fontSize),
      minHeight: height,
      paddingRight: padding + 20,
      backgroundPosition: `calc(100% - ${center - 0.25}px) 50%, calc(100% - ${center - 4.75}px) 50%`,
    }
  }
)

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
  ...selectNativeSizing,
})

const selectRow = {
  context: SelectContext,
  width: '100%',
  maxWidth: '100%',
  overflow: 'hidden',
  flexWrap: 'nowrap',
  justifyContent: 'space-between',
  outlineColor: 'focus-visible:outline-color disabled:border-color-disabled',
  outlineStyle: 'focus-visible:solid',
} as const

export const SelectTrigger = styled(SelectBehavior.Trigger, {
  displayName: 'SelectTrigger',
  ...selectRow,
  backgroundColor:
    'background hover:background-hover press:background-press disabled:background/45',
  borderColor: 'border-color hover:border-color-hover disabled:border-color-disabled',
  borderWidth: 1,
  outlineWidth: 'focus-visible:2px',
  ...selectSizing(frameSize),
})

export const SelectValue = styled(SelectBehavior.Value, {
  context: SelectContext,
  displayName: 'SelectValue',
  color: 'color disabled:placeholder-color',
  ...selectTextSizing,
}).resolve(labelTruncation)

const IconGlyph = styled(SizableText, {
  displayName: 'SelectIconGlyph',
  color: 'color',
  fontSize: 16,
  lineHeight: 1,
  userSelect: 'none',
})

const downChevron = <IconGlyph>▾</IconGlyph>

export const SelectIcon = styled(SelectBehavior.Icon, {
  context: SelectContext,
  displayName: 'SelectIcon',
  marginLeft: 'auto',
  children: downChevron,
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
  displayName: 'SelectItem',
  ...selectRow,
  cursor: 'default',
  outlineOffset: -1,
  borderRadius: 6,
  backgroundColor: 'hover:background-hover press:background-press focus:background-focus',
  outlineWidth: 'focus-visible:1px',
  ...selectSizing((paddingHorizontal, paddingVertical) => ({
    gap: paddingVertical,
    paddingHorizontal,
    paddingVertical,
  })),
})

export const SelectItemText = styled(SelectBehavior.ItemText, {
  context: SelectContext,
  displayName: 'SelectItemText',
  color: 'color',
  userSelect: 'none',
  ...selectTextSizing,
}).resolve(labelTruncation)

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

const scrollButtonStyle = {
  alignItems: 'center',
  backgroundColor: 'background',
  height: 28,
  justifyContent: 'center',
} as const

export const SelectScrollUpButton = styled(SelectBehavior.ScrollUpButton, {
  displayName: 'SelectScrollUpButton',
  ...scrollButtonStyle,
  children: <IconGlyph>▴</IconGlyph>,
})

export const SelectScrollDownButton = styled(SelectBehavior.ScrollDownButton, {
  displayName: 'SelectScrollDownButton',
  ...scrollButtonStyle,
  children: downChevron,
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
