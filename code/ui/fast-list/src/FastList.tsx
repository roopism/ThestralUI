import { LegendList } from '@legendapp/list/react'
import { useDirection } from '@thestralui/use-direction'
import { useCallback, useRef } from 'react'
import { type FastListProps, useListDefaults } from './shared'

export function FastList<Item>(props: FastListProps<Item>) {
  const {
    dir,
    accessibilityLabel,
    style,
    indicatorStyle,
    onRefresh,
    refreshing,
    ItemSeparatorComponent: Separator,
    renderItem,
    ...list
  } = useListDefaults(props)
  const direction = useDirection(dir)
  const horizontalRTL = list.horizontal && direction === 'rtl'
  // The recycler positions RTL cells in physical coordinates. Restore reading
  // direction inside each cell so its text and trailing separator flow together.
  const renderRTLItem = useCallback(
    (info: Parameters<typeof renderItem>[0]) => (
      <div dir="rtl" style={{ display: 'flex' }}>
        {renderItem(info)}
        {Separator && info.index < list.data.length - 1 && (
          <Separator leadingItem={info.item} />
        )}
      </div>
    ),
    [renderItem, Separator, list.data.length]
  )
  const start = useRef<React.Touch | undefined>(undefined)
  const canPull = !list.horizontal && !!onRefresh && !refreshing
  return (
    <LegendList
      {...list}
      renderItem={horizontalRTL ? renderRTLItem : renderItem}
      ItemSeparatorComponent={horizontalRTL ? undefined : Separator}
      recycleItems
      rtl={direction === 'rtl'}
      dir={direction}
      aria-label={accessibilityLabel}
      aria-busy={refreshing}
      style={{
        flex: 1,
        colorScheme:
          indicatorStyle === 'white'
            ? 'dark'
            : indicatorStyle === 'black'
              ? 'light'
              : 'normal',
        overscrollBehaviorY: canPull || refreshing ? 'contain' : undefined,
        ...style,
      }}
      onTouchStart={
        canPull
          ? (event) => {
              start.current =
                event.touches.length === 1 && event.currentTarget.scrollTop <= 0
                  ? event.touches[0]
                  : undefined
            }
          : undefined
      }
      onTouchCancel={() => {
        start.current = undefined
      }}
      onTouchEnd={(event) => {
        const first = start.current
        start.current = undefined
        const last = event.changedTouches[0]
        if (
          !canPull ||
          !first ||
          !last ||
          last.identifier !== first.identifier ||
          event.currentTarget.scrollTop > 0
        )
          return
        const dy = last.clientY - first.clientY
        if (dy >= 64 && dy > Math.abs(last.clientX - first.clientX)) onRefresh()
      }}
    />
  )
}
