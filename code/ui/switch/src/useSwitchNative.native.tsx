import { shouldRenderNativePlatform, View } from '@thestralui/core'
import { registerFocusable } from '@thestralui/focusable'
import * as React from 'react'
import { findNodeHandle, Switch as NativeSwitch } from 'react-native'
import type { LayoutRectangle } from '@thestralui/react-native-types'
import type { UseSwitchNativeProps } from './types'

/**
 * native version - handles registerFocusable and renders NativeSwitch when appropriate
 */
export function useSwitchNative(props: UseSwitchNativeProps): React.ReactNode | null {
  const { id, disabled, native, nativeProps, checked, setChecked } = props
  const [frame, setFrame] = React.useState<LayoutRectangle>()
  const switchRef = React.useRef<React.ComponentRef<typeof NativeSwitch>>(null)

  React.useEffect(() => {
    if (!id) return
    if (disabled) return

    return registerFocusable(id, {
      focusAndSelect: () => {
        setChecked((value) => !value)
      },
      focus: () => {},
    })
  }, [id, disabled, setChecked])

  const renderNative = shouldRenderNativePlatform(native)
  if (renderNative === 'android' || renderNative === 'ios') {
    const { hitSlop, onLayout, ...switchProps } = {
      disabled,
      value: checked,
      onValueChange: setChecked,
      ...nativeProps,
    }
    const inactive = switchProps.disabled ?? switchProps.accessibilityState?.disabled
    return (
      <>
        {frame && !inactive && (
          <View
            position="absolute"
            left={frame.x}
            top={frame.y}
            width={frame.width}
            height={frame.height}
            hitSlop={hitSlop}
            accessible={false}
            importantForAccessibility="no"
            onPress={(event) => {
              const next = !switchProps.value
              if (switchProps.onChange) {
                const target = findNodeHandle(switchRef.current)
                if (target != null) {
                  switchProps.onChange({ ...event, nativeEvent: { target, value: next } })
                }
              }
              switchProps.onValueChange?.(next)
            }}
          />
        )}
        <NativeSwitch
          ref={switchRef}
          {...switchProps}
          onLayout={(event) => {
            setFrame(event.nativeEvent.layout)
            onLayout?.(event)
          }}
        />
      </>
    )
  }

  return null
}
