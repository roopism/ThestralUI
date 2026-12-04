import { isIos } from '@thestralui/constants'
import { useEffect, useRef } from 'react'
import { AccessibilityInfo } from 'react-native'

export function useAnnouncement(message: string, live: 'assertive' | 'polite') {
  const last = useRef('')
  useEffect(() => {
    if (isIos && message && last.current !== message) {
      AccessibilityInfo.announceForAccessibilityWithOptions(message, {
        queue: live === 'polite',
      })
    }
    last.current = message
  }, [message, live])
}
