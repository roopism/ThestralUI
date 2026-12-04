'use client'

// Styled ToggleGroup = the unstyled @thestralui/ui ToggleGroup behavior + the
// default v2-look skin on its Item (theme palette, border, hover/press/focus
// color styling, the default active appearance) and the size table: a minimum
// hit target that can grow with its label.
// Single skin definition; the shadcn registry item is generated from this file.
import {
  type ComponentSize,
  createRefComponent,
  type GetProps,
  isWeb,
  styled,
  type ThestralUIElement,
  withStaticProperties,
} from '@thestralui/core'
import { ToggleGroup as UiToggleGroup } from '@thestralui/toggle-group'
import type * as React from 'react'

export type ToggleGroupSize = ComponentSize | boolean

const toggleGroupItemSize = { xs: 26, sm: 34, md: 38, lg: 42, xl: 50 } as const

export const ToggleGroupItem = styled(UiToggleGroup.Item, {
  displayName: 'ToggleGroupItem',
  // "on" swaps the item onto the brand theme rather than recoloring its
  // background, so the fill, the border and the icon (icons read theme.color,
  // they do not inherit CSS color) move together. Checkbox and Switch do the same.
  activeTheme: 'brand',
  backgroundColor:
    'background hover:background-hover press:background-press disabled:background/45',
  borderColor:
    'border-color hover:border-color-hover press:border-color-press disabled:border-color-disabled',
  borderWidth: 1,
  paddingInline: '2',
  outlineColor: 'focus-visible:outline-color disabled:border-color-disabled',
  outlineWidth: 'focus-visible:2px',
  outlineStyle: 'focus-visible:solid',
  zIndex: 'focus-visible:10',
  variants: {
    size: styled.dynamic<keyof typeof toggleGroupItemSize | boolean>(
      (value, { largeText }) => {
        if (value === false) return
        const size = value === true ? 'md' : value
        const dimension = toggleGroupItemSize[size]
        const borderRadius = size === 'xs' ? 'sm' : size === 'xl' ? 'lg' : 'md'
        if (!isWeb && !largeText)
          return { width: dimension, height: dimension, borderRadius }
        return {
          minWidth: dimension,
          minHeight: dimension,
          borderRadius,
          ...(largeText && { maxWidth: '100%' }),
        }
      }
    ),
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
