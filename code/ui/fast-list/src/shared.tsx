import type { LegendListProps, LegendListRef } from '@legendapp/list/react'
import {
  View,
  getTokens,
  useComposedRefs,
  useTheme,
  useThemeName,
} from '@thestralui/core'
import type { ViewStyle } from '@thestralui/react-native-types'
import type { CSSProperties, Ref } from 'react'

export type FastListRef = Pick<LegendListRef, 'scrollToOffset' | 'scrollToIndex'>

export type FastListProps<Item> = Pick<
  LegendListProps<Item>,
  | 'estimatedItemSize'
  | 'getFixedItemSize'
  | 'getItemType'
  | 'extraData'
  | 'horizontal'
  | 'keyExtractor'
  | 'showsHorizontalScrollIndicator'
  | 'showsVerticalScrollIndicator'
> & {
  data: readonly Item[]
  renderItem: NonNullable<LegendListProps<Item>['renderItem']>
  ItemSeparatorComponent?: LegendListProps<Item>['ItemSeparatorComponent'] | null
  style?: CSSProperties & ViewStyle
  dir?: 'ltr' | 'rtl'
  accessibilityLabel?: string
  indicatorStyle?: 'black' | 'white' | 'default'
  onRefresh?: () => void
  refreshing?: boolean
  ref?: Ref<FastListRef>
}

function Divider({ vertical }: { vertical?: boolean }) {
  const theme = useTheme()
  const color = (theme['border-color'] ?? theme.borderColor ?? theme.color)?.get()
  const thickness = getTokens().borderWidth?.[1]?.val ?? 1
  return (
    <View
      aria-hidden
      accessible={false}
      flexShrink={0}
      alignSelf="stretch"
      backgroundColor={color}
      width={vertical ? thickness : undefined}
      height={vertical ? undefined : thickness}
    />
  )
}

const verticalDivider = () => <Divider vertical />
const horizontalDivider = () => <Divider />

export function useListDefaults<Item>(
  {
    ref,
    horizontal,
    ItemSeparatorComponent = horizontal ? verticalDivider : horizontalDivider,
    estimatedItemSize,
    indicatorStyle,
    ...props
  }: FastListProps<Item>,
  localRef?: Ref<FastListRef>
) {
  const themeName = useThemeName()
  const size: unknown = estimatedItemSize ?? getTokens().size?.[4]?.val
  return {
    ...props,
    ref: useComposedRefs<FastListRef | null>(ref, localRef),
    horizontal,
    estimatedItemSize:
      typeof size === 'number' && Number.isFinite(size) && size > 0 ? size : 44,
    ItemSeparatorComponent: ItemSeparatorComponent ?? undefined,
    indicatorStyle: indicatorStyle ?? (themeName.startsWith('dark') ? 'white' : 'black'),
  }
}
