/**
 * The one platform setup path for `@thestralui/core`: native base views, the element
 * layout/measure hooks, the react-native media driver, and the provider wrapper
 * that enables layout measurement.
 *
 * Importing this module runs `setupHooks` as a side effect. Both the regular root
 * (`@thestralui/core`) and the private `@thestralui/core/internal-runtime` entry import
 * it, so setup happens exactly once and import order never selects behavior.
 *
 * It reaches the shared runtime through `@thestralui/web/internal-runtime` rather than
 * the `@thestralui/web` root, so a frontend package that only needs setup does not also
 * pull in the regular inline-style frontend's public bindings.
 */
import { useIsomorphicLayoutEffect } from '@thestralui/constants'
import { useContext } from 'react'
import {
  createMeasure,
  createMeasureInWindow,
  createMeasureLayout,
  enable,
  useElementLayout,
} from '@thestralui/use-element-layout'
import type {
  ThestralUIProviderProps,
  createThestralUI as createThestralUIWebType,
  setupHooks as setupWebHooks,
} from '@thestralui/web'
import {
  ThestralUIProvider as WebThestralUIProvider,
  createThestralUI as createThestralUIWeb,
  setupHooks,
} from '@thestralui/web/internal-runtime'
import { createOptimizedView } from './createOptimizedView'
import { getBaseViews } from './getBaseViews'
import { setupMedia } from './setupMedia'

type GestureEnabledFreezeState = {
  frozen: boolean
  enabled: boolean
  warned: boolean
}

const GESTURE_STATE_KEY = '__thestralui_gesture__'
const GESTURE_ENABLED_FREEZE_KEY = '__thestralui_gesture_enabled_freeze__'

function freezeGestureHandlerEnabledMode() {
  const g = globalThis as typeof globalThis & {
    [GESTURE_STATE_KEY]?: { enabled?: boolean }
    [GESTURE_ENABLED_FREEZE_KEY]?: GestureEnabledFreezeState
  }

  const freezeState = (g[GESTURE_ENABLED_FREEZE_KEY] ??= {
    frozen: false,
    enabled: false,
    warned: false,
  })

  if (freezeState.frozen) {
    return
  }

  freezeState.frozen = true
  freezeState.enabled = Boolean(g[GESTURE_STATE_KEY]?.enabled)
  freezeState.warned = false
}

// adds useElementLayout enable
export const ThestralUIProvider = (props: ThestralUIProviderProps) => {
  if (process.env.THESTRALUI_TARGET === 'native') {
    freezeGestureHandlerEnabledMode()
  }

  useIsomorphicLayoutEffect(() => {
    enable()
  }, [])

  return <WebThestralUIProvider {...props} />
}

// automate using the react native media driver
export const createThestralUI: typeof createThestralUIWebType = (conf) => {
  if (conf.media) {
    conf.media = setupMedia(conf.media)
  }
  return createThestralUIWeb(conf)
}

const baseViews = getBaseViews()

// setup internal hooks:

setupHooks({
  getBaseViews,

  setElementProps: (node) => {
    if (process.env.THESTRALUI_TARGET === 'web') {
      // web only
      if (node && !node['measure']) {
        node.measure ||= createMeasure(node)
        node.measureInWindow ||= createMeasureInWindow(node)
        node.measureLayout ||= createMeasureLayout(node)
      }
    }
  },

  usePropsTransform:
    process.env.THESTRALUI_TARGET === 'web'
      ? function usePropsTransform(elementType, propsIn, stateRef) {
          const isDOM = typeof elementType === 'string'

          // map the React Native-shaped public prop surface onto DOM hosts
          const {
            // remove event props handles by useResponderEvents
            onMoveShouldSetResponder,
            onMoveShouldSetResponderCapture,
            onResponderEnd,
            onResponderGrant,
            onResponderMove,
            onResponderReject,
            onResponderRelease,
            onResponderStart,
            onResponderTerminate,
            onResponderTerminationRequest,
            onScrollShouldSetResponder,
            onScrollShouldSetResponderCapture,
            onSelectionChangeShouldSetResponder,
            onSelectionChangeShouldSetResponderCapture,
            onStartShouldSetResponder,
            onStartShouldSetResponderCapture,

            // android
            collapsable,
            focusable,

            // deprecated,
            accessible,
            accessibilityDisabled,

            onLayout,
            hrefAttrs,

            ...plainDOMProps
          } = propsIn

          useElementLayout(stateRef, isDOM ? (onLayout as any) : undefined)

          if (isDOM) {
            // TODO move into getSplitStyles
            if (plainDOMProps.href && hrefAttrs) {
              const { download, rel, target } = hrefAttrs
              if (download != null) {
                plainDOMProps.download = download
              }
              if (rel) {
                plainDOMProps.rel = rel
              }
              if (typeof target === 'string') {
                plainDOMProps.target = target.charAt(0) !== '_' ? `_${target}` : target
              }
            }
            return plainDOMProps
          }
        }
      : () => undefined,

  // attempt at properly fixing RN input, but <Pressable><TextInput /> just doesnt work on RN
  ...(process.env.THESTRALUI_TARGET === 'native' && {
    useChildren(elementType, children, viewProps, isPassthrough) {
      // hook: read TextAncestor before ANY per-render branch — elementType and
      // isPassthrough change between renders (Adapt/Popover toggle passThrough)
      // and must not change the hook count. baseViews resolves once at module
      // load, so the TextAncestor presence branch is constant for the app's
      // lifetime (rules-of-hooks safe, same pattern as the isAndroid-gated
      // NativeMenuContext read in createComponent).
      const isInText = baseViews.TextAncestor
        ? // eslint-disable-next-line react-hooks/rules-of-hooks
          Boolean(useContext(baseViews.TextAncestor))
        : false

      if (process.env.NODE_ENV === 'test') {
        // test mode - just use regular views since optimizations cause weirdness
        return
      }

      if (isPassthrough) {
        return
      }

      if (elementType === baseViews.View && baseViews.TextAncestor) {
        // optimize view
        return createOptimizedView(children, viewProps, baseViews, isInText)
      }
    },
  }),
} satisfies Parameters<typeof setupWebHooks>[0])
