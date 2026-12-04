import { LegendList, useIsLastItem } from '@legendapp/list/react-native'
import { useDirection } from '@thestralui/use-direction'
import { useCallback, useEffect, useState } from 'react'
import { AccessibilityInfo, I18nManager, View } from 'react-native'
import { type FastListProps, useListDefaults } from './shared'

function TrailingSeparator<Item>({
  component: Separator,
  item,
}: {
  component: NonNullable<FastListProps<Item>['ItemSeparatorComponent']>
  item: Item
}) {
  return useIsLastItem() ? null : <Separator leadingItem={item} />
}

export function FastList<Item>(props: FastListProps<Item>) {
  const { dir, renderItem, keyExtractor, ItemSeparatorComponent: Separator, ...list } =
    useListDefaults(props)
  const direction = useDirection(dir)
  const rtl = dir ? dir === 'rtl' : direction === 'rtl' || I18nManager.isRTL
  const [reader, setReader] = useState(false)
  useEffect(() => {
    if (!list.horizontal) return
    let pending = true
    const subscription = AccessibilityInfo.addEventListener(
      'screenReaderChanged',
      (enabled) => {
        pending = false
        setReader(enabled)
      }
    )
    void AccessibilityInfo.isScreenReaderEnabled().then((enabled) => {
      if (pending) setReader(enabled)
    })
    return () => {
      pending = false
      subscription.remove()
    }
  }, [list.horizontal])
  const keepAll = list.horizontal && reader
  const renderRow = useCallback(
    (info: Parameters<typeof renderItem>[0]) => (
      <View
        key={keepAll ? keyExtractor?.(info.item, info.index) : undefined}
        accessible={false}
        style={{ direction: rtl ? 'rtl' : 'ltr', flexDirection: 'row' }}
      >
        {renderItem(info)}
        {Separator && <TrailingSeparator component={Separator} item={info.item} />}
      </View>
    ),
    [renderItem, keepAll, keyExtractor, rtl, Separator]
  )
  return (
    <LegendList
      {...list}
      // Cells already have physical x positions. Prevent the native scroll
      // view from mirroring them a second time on an RTL device.
      style={list.horizontal ? { ...list.style, direction: 'ltr' } : list.style}
      // Start with ordered slots when a reader joins a scrolled list. Slot keys
      // track positions so data edits preserve the native traversal order.
      key={keepAll ? 'reading' : 'scrolling'}
      keyExtractor={keepAll ? positionKey : keyExtractor}
      renderItem={list.horizontal && (rtl || keepAll) ? renderRow : renderItem}
      ItemSeparatorComponent={list.horizontal && (rtl || keepAll) ? undefined : Separator}
      rtl={rtl}
      recycleItems={!keepAll}
      alwaysRender={keepAll ? { top: list.data.length } : undefined}
    />
  )
}

function positionKey(_item: unknown, index: number) {
  return String(index)
}
