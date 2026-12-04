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
  const {
    dir,
    renderItem,
    keyExtractor,
    ItemSeparatorComponent: Separator,
    ...list
  } = useListDefaults(props)
  const direction = useDirection(dir, I18nManager.isRTL ? 'rtl' : 'ltr')
  const rtl = direction === 'rtl'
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
  const wrapRows = list.horizontal && (rtl || reader)
  const renderRow = useCallback(
    (info: Parameters<typeof renderItem>[0]) => (
      <View
        key={keepAll ? keyExtractor?.(info.item, info.index) : undefined}
        accessible={false}
        style={{ direction, flexDirection: 'row' }}
      >
        {renderItem(info)}
        {Separator && <TrailingSeparator component={Separator} item={info.item} />}
      </View>
    ),
    [renderItem, keepAll, keyExtractor, direction, Separator]
  )
  return (
    <LegendList
      {...list}
      // Cells already have physical x positions. Prevent the native scroll
      // view from mirroring them a second time on an RTL device.
      style={{ ...list.style, direction: list.horizontal ? 'ltr' : direction }}
      // New axes need fresh cell positions. A reader joining a scrolled
      // horizontal list also needs slots allocated in reading order.
      key={
        list.horizontal ? `${direction}-${keepAll ? 'reading' : 'scrolling'}` : 'vertical'
      }
      keyExtractor={keepAll ? positionKey : keyExtractor}
      renderItem={wrapRows ? renderRow : renderItem}
      ItemSeparatorComponent={wrapRows ? undefined : Separator}
      rtl={rtl}
      recycleItems={!keepAll}
      alwaysRender={keepAll ? { top: list.data.length } : undefined}
    />
  )
}

function positionKey(_item: unknown, index: number) {
  return String(index)
}
