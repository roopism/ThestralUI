import { LegendList, useIsLastItem } from '@legendapp/list/react'
import { useDirection } from '@thestralui/use-direction'
import { useCallback, useRef } from 'react'
import { type FastListProps, useListDefaults } from './shared'

function HorizontalSeparator<Item>({
  component: Separator,
  item,
}: {
  component: NonNullable<FastListProps<Item>['ItemSeparatorComponent']>
  item: Item
}) {
  const last = useIsLastItem()
  return last ? null : <Separator leadingItem={item} />
}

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
  // The recycler positions cells in physical coordinates. Give the item and
  // its trailing separator their own flex row in the list's reading direction.
  const renderHorizontalItem = useCallback(
    (info: Parameters<typeof renderItem>[0]) => (
      <div dir={direction} style={{ display: 'flex' }}>
        {renderItem(info)}
        {Separator && <HorizontalSeparator component={Separator} item={info.item} />}
      </div>
    ),
    [direction, renderItem, Separator]
  )
  const start = useRef<React.Touch | undefined>(undefined)
  const canPull = !list.horizontal && !!onRefresh && !refreshing
  return (
    <LegendList
      {...list}
      key={list.horizontal ? direction : 'vertical'}
      renderItem={list.horizontal ? renderHorizontalItem : renderItem}
      ItemSeparatorComponent={list.horizontal ? undefined : Separator}
      recycleItems
      rtl={direction === 'rtl'}
      dir={direction}
      aria-label={accessibilityLabel}
      aria-busy={refreshing}
      style={{
        flex: '1 1 auto',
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
