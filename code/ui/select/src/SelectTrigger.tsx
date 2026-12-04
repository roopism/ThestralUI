import { useComposedRefs } from '@thestralui/compose-refs'
import { isWeb as runtimeIsWeb } from '@thestralui/constants'
import {
  createChangeEventDetails,
  createStyledHOC,
  styled,
  Text,
  View,
  type GetProps,
} from '@thestralui/core'
import { composeEventHandlers } from '@thestralui/helpers'
import { LabelFrame } from '@thestralui/label'
import * as React from 'react'

import { useSelectContext, useSelectItemParentContext } from './context'
import type { SelectOpenChangeDetails, SelectScopedProps } from './types'

const TRIGGER_NAME = 'SelectTrigger'
const isWeb =
  process.env.THESTRALUI_TARGET === 'web' ||
  (process.env.THESTRALUI_TARGET !== 'native' && runtimeIsWeb)

export const SelectTriggerFrame = styled(View, {
  displayName: TRIGGER_NAME,
  alignItems: 'center',
  flexDirection: 'row',
  render: <button type="button" />,
})

export type SelectTriggerProps = SelectScopedProps<GetProps<typeof SelectTriggerFrame>>

export const SelectTrigger = createStyledHOC(
  SelectTriggerFrame,
  function SelectTrigger(propsIn: SelectScopedProps<{}>, forwardedRef) {
    const props: SelectTriggerProps = propsIn
    const { scope, disabled = false, ...triggerProps } = props
    const context = useSelectContext(scope)
    const itemParentContext = useSelectItemParentContext(scope)
    const labelId = React.useId()
    const [button, setButton] = React.useState<React.ComponentRef<
      typeof SelectTriggerFrame
    > | null>(null)
    const composedRefs = useComposedRefs(
      forwardedRef,
      context.floatingContext?.refs.setReference as any,
      isWeb ? setButton : undefined
    )
    // whether the press in flight began as a touch, so its click opens
    const pressIsTouch = React.useRef(false)

    if (itemParentContext.shouldRenderWebNative) {
      const labelledBy =
        triggerProps['aria-labelledby'] ?? triggerProps.accessibilityLabelledBy
      return (
        <LabelFrame
          id={triggerProps.id === itemParentContext.id ? undefined : triggerProps.id}
          position="absolute"
          width={1}
          height={1}
          overflow="hidden"
          clipPath="inset(50%)"
          htmlFor={itemParentContext.id}
          aria-labelledby={Array.isArray(labelledBy) ? labelledBy.join(' ') : labelledBy}
        >
          {triggerProps['aria-label'] ??
            triggerProps.accessibilityLabel ??
            triggerProps.children}
        </LabelFrame>
      )
    }

    const toggleOpen = (
      event?: any,
      reason: 'trigger-press' | 'keyboard' = 'trigger-press'
    ) => {
      if (!disabled) {
        itemParentContext.requestOpenChange(
          !context.open,
          createChangeEventDetails(
            reason,
            event?.nativeEvent || event,
            event?.currentTarget
          ) as SelectOpenChangeDetails
        )
      }
    }
    const interactionProps =
      process.env.THESTRALUI_TARGET === 'web' && context.interactions
        ? context.interactions.getReferenceProps({
            ...triggerProps,
            onMouseDown: composeEventHandlers(triggerProps.onMouseDown as any, () =>
              context.floatingContext?.update?.()
            ),
          } as any)
        : {
            ...triggerProps,
            ...(isWeb
              ? {
                  // a mouse opens on press so a press, drag and release picks
                  // in one gesture. a touch opens on release, as a native
                  // select does: opening on touchstart mounts the sheet
                  // overlay under the finger, and the same tap's click then
                  // lands on it and closes the sheet again.
                  onMouseDown: composeEventHandlers(
                    triggerProps.onMouseDown as any,
                    (event: any) => {
                      pressIsTouch.current = event.type === 'touchstart'
                      if (pressIsTouch.current) return
                      event.preventDefault()
                      toggleOpen(event)
                    }
                  ),
                  onPress: composeEventHandlers(
                    triggerProps.onPress as any,
                    (event: any) => {
                      if (!pressIsTouch.current) return
                      pressIsTouch.current = false
                      toggleOpen(event)
                    }
                  ),
                }
              : {
                  onPress: composeEventHandlers(triggerProps.onPress as any, toggleOpen),
                }),
            onKeyDown: composeEventHandlers(
              triggerProps.onKeyDown as any,
              (event: any) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  toggleOpen(event, 'keyboard')
                }
              }
            ),
          }

    let children = triggerProps.children
    if (isWeb && !triggerProps.asChild) {
      // A combobox takes its name from a referenced label. Keep the reference
      // on the rendered contents so selected values and custom text stay live.
      children = (
        <Text id={labelId} display="contents">
          {children}
        </Text>
      )
    }
    const id =
      triggerProps.id ??
      itemParentContext.id ??
      (triggerProps.asChild ? labelId : undefined)

    return (
      <SelectTriggerFrame
        accessible={isWeb ? undefined : true}
        type="button"
        id={id}
        aria-labelledby={
          isWeb &&
          !triggerProps['aria-label'] &&
          !(button as HTMLButtonElement | null)?.labels?.length
            ? triggerProps.asChild
              ? id
              : labelId
            : undefined
        }
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={context.open}
        aria-controls={context.open ? context.sheetViewportId : undefined}
        {...(process.env.THESTRALUI_TARGET === 'web' && {
          'data-state': context.open ? 'open' : 'closed',
        })}
        aria-autocomplete="none"
        accessibilityRole={isWeb ? undefined : 'button'}
        accessibilityState={isWeb ? undefined : { expanded: context.open, disabled }}
        dir={context.dir}
        disabled={disabled}
        data-disabled={disabled ? '' : undefined}
        // like Button: the frame's render element hides its <button> tag from the
        // core disabled mapping, so a disabled trigger renders a plain 'button' tag that the
        // core maps to a native disabled button
        {...(isWeb && disabled && { render: 'button', type: 'button', tabIndex: -1 })}
        {...interactionProps}
        ref={composedRefs}
      >
        {children}
      </SelectTriggerFrame>
    )
  }
)
