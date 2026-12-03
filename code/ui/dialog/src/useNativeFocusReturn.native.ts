import type { ThestralUIElement } from '@thestralui/core'
import { useEffect, useRef } from 'react'
import { AccessibilityInfo, type View } from 'react-native'

export function useNativeFocusReturn(
  open: boolean | undefined,
  trigger: React.RefObject<ThestralUIElement | null>
) {
  const wasOpen = useRef(open)
  useEffect(() => {
    if (wasOpen.current && !open && trigger.current) {
      AccessibilityInfo.sendAccessibilityEvent?.(
        trigger.current as React.ComponentRef<typeof View>,
        'focus'
      )
    }
    wasOpen.current = open
  }, [open, trigger])
}
