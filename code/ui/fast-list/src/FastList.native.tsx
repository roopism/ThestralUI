import { LegendList } from '@legendapp/list/react-native'
import { useDirection } from '@thestralui/use-direction'
import { useCallback, useEffect, useState } from 'react'
import { AccessibilityInfo, I18nManager, View } from 'react-native'
import { type FastListProps, useListDefaults } from './shared'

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
        key={keyExtractor?.(info.item, info.index)}
        accessible={false}
        style={{ direction: rtl ? 'rtl' : 'ltr', flexDirection: 'row' }}
      >
        {renderItem(info)}
        {Separator && info.index < list.data.length - 1 && (
          <Separator leadingItem={info.item} />
        )}
      </View>
    ),
    [renderItem, keyExtractor, rtl, Separator, list.data.length]
  )
  return (
    <LegendList
      {...list}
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
