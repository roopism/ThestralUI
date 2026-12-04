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
  return (
    <View
      aria-hidden
      accessible={false}
      flexShrink={0}
      alignSelf="stretch"
      backgroundColor={color}
      width={vertical ? 1 : undefined}
      height={vertical ? undefined : 1}
    />
  )
}

const verticalDivider = () => <Divider vertical />
const horizontalDivider = () => <Divider />

export function useListDefaults<Item>({
  ref,
  horizontal,
  ItemSeparatorComponent = horizontal ? verticalDivider : horizontalDivider,
  estimatedItemSize,
  indicatorStyle,
  ...props
}: FastListProps<Item>) {
  const themeName = useThemeName()
  return {
    ...props,
    ref: useComposedRefs<FastListRef | null>(ref),
    horizontal,
    estimatedItemSize: estimatedItemSize ?? getTokens().size['4']?.val ?? 44,
    ItemSeparatorComponent: ItemSeparatorComponent ?? undefined,
    indicatorStyle: indicatorStyle ?? (themeName.startsWith('dark') ? 'white' : 'black'),
  }
}
