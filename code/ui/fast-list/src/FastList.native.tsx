import { LegendList } from '@legendapp/list/react-native'
import { useDirection } from '@thestralui/use-direction'
import { useEffect, useState } from 'react'
import { AccessibilityInfo, I18nManager } from 'react-native'
import { type FastListProps, useListDefaults } from './shared'

export function FastList<Item>(props: FastListProps<Item>) {
  const { dir, ...list } = useListDefaults(props)
  const direction = useDirection(dir)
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
  // Keep offscreen cells available for native focus traversal while a screen reader is active.
  const keepAll = list.horizontal && reader
  return (
    <LegendList
      {...list}
      rtl={dir ? dir === 'rtl' : direction === 'rtl' || I18nManager.isRTL}
      recycleItems={!keepAll}
      alwaysRender={keepAll ? { top: list.data.length } : undefined}
    />
  )
}
