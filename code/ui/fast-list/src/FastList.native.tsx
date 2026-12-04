import {
  LegendList,
  type LegendListRef,
  useIsLastItem,
} from '@legendapp/list/react-native'
import { useDirection } from '@thestralui/use-direction'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  AccessibilityInfo,
  I18nManager,
  Platform,
  type ScrollViewInstance,
  View,
} from 'react-native'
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
  const listRef = useRef<LegendListRef>(null)
  const {
    dir,
    renderItem,
    keyExtractor,
    ItemSeparatorComponent: Separator,
    ...list
  } = useListDefaults(props, listRef)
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
  const listKey = list.horizontal
    ? `${direction}-${keepAll ? 'reading' : 'scrolling'}`
    : 'vertical'
  const rtlStart =
    Platform.OS === 'ios' && list.horizontal && rtl && list.data.length > 0
      ? listKey
      : null
  const onContentSizeChange = useMemo(() => {
    if (!rtlStart) return
    let positioned = false
    return (width: number) => {
      if (positioned || width <= 0) return
      const scrollView: ScrollViewInstance | null = listRef.current?.getNativeScrollRef()
      if (!scrollView) return
      positioned = true
      scrollView.scrollToEnd({ animated: false })
    }
  }, [rtlStart])
  const wrapRows = list.horizontal && (rtl || reader)
  const renderRow = useCallback(
    (info: Parameters<typeof renderItem>[0]) => (
      <View
        key={keepAll ? keyExtractor?.(info.item, info.index) : undefined}
        accessible={false}
        // Fabric groups each native view's accessibility children. Keep this
        // container so each row's actions follow its label in the iOS tree.
        collapsable={Platform.OS !== 'ios' || !keepAll}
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
      key={listKey}
      keyExtractor={keepAll ? positionKey : keyExtractor}
      renderItem={wrapRows ? renderRow : renderItem}
      ItemSeparatorComponent={wrapRows ? undefined : Separator}
      rtl={rtl}
      // Native offset zero is the left edge. Use the measured scroll extent
      // once the native content has a width and can scroll to its right edge.
      onContentSizeChange={onContentSizeChange}
      recycleItems={!keepAll}
      alwaysRender={keepAll ? { top: list.data.length } : undefined}
    />
  )
}

function positionKey(_item: unknown, index: number) {
  return String(index)
}
