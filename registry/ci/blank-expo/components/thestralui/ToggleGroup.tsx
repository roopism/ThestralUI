// Styled ToggleGroup = the unstyled @thestralui/ui ToggleGroup behavior + the
// default v2-look skin on its Item (theme palette, border, hover/press/focus
// color styling, the default active appearance) and the size table: a minimum
// hit target that can grow with its label.
// Single skin definition; the shadcn registry item is generated from this file.
import {
  type ComponentSize,
  createRefComponent,
  type GetProps,
  styled,
  type ThestralUIElement,
  withStaticProperties,
} from '@thestralui/core'
import { ToggleGroup as UiToggleGroup } from '@thestralui/toggle-group'
import type * as React from 'react'

export type ToggleGroupSize = ComponentSize | boolean

const toggleGroupItemSize = {
  xs: { minWidth: 26, minHeight: 26, borderRadius: 'sm' },
  sm: { minWidth: 34, minHeight: 34, borderRadius: 'md' },
  md: { minWidth: 38, minHeight: 38, borderRadius: 'md' },
  lg: { minWidth: 42, minHeight: 42, borderRadius: 'md' },
  xl: { minWidth: 50, minHeight: 50, borderRadius: 'lg' },
} as const

export const ToggleGroupItem = styled(UiToggleGroup.Item, {
  displayName: 'ToggleGroupItem',
  // "on" swaps the item onto the brand theme rather than recoloring its
  // background, so the fill, the border and the icon (icons read theme.color,
  // they do not inherit CSS color) move together. Checkbox and Switch do the same.
  activeTheme: 'brand',
  backgroundColor: 'background hover:background-hover press:background-press',
  borderColor: 'border-color hover:border-color-hover press:border-color-press',
  borderWidth: 1,
  paddingInline: '2',
  outlineColor: 'focus-visible:outline-color',
  outlineWidth: 'focus-visible:2px',
  outlineStyle: 'focus-visible:solid',
  zIndex: 'focus-visible:10',
  variants: {
    size: {
      ...toggleGroupItemSize,
      true: toggleGroupItemSize.md,
    },
  } as const,
  defaultVariants: {
    size: 'md',
  },
})

// see Dialog.tsx: withStaticProperties assigns in place, so composing onto
// UiToggleGroup would rewrite @thestralui/ui's own ToggleGroup.Item for every consumer
// of the unstyled package.
const ToggleGroupRoot = createRefComponent<
  ThestralUIElement,
  React.ComponentProps<typeof UiToggleGroup>
>(function ToggleGroup(props, ref) {
  return <UiToggleGroup {...props} ref={ref} />
})

export const ToggleGroup = withStaticProperties(ToggleGroupRoot, {
  Item: ToggleGroupItem,
})

export type ToggleGroupItemProps = GetProps<typeof ToggleGroupItem>
