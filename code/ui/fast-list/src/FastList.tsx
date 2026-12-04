import { LegendList } from '@legendapp/list/react'
import { useDirection } from '@thestralui/use-direction'
import { useRef } from 'react'
import { type FastListProps, useListDefaults } from './shared'

export function FastList<Item>(props: FastListProps<Item>) {
  const {
    dir,
    accessibilityLabel,
    style,
    indicatorStyle,
    onRefresh,
    refreshing,
    ...list
  } = useListDefaults(props)
  const direction = useDirection(dir)
  const start = useRef<React.Touch | undefined>(undefined)
  const canPull = !list.horizontal && !!onRefresh && !refreshing
  return (
    <LegendList
      {...list}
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
