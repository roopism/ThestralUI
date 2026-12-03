import { useIsomorphicLayoutEffect } from '@thestralui/constants'
import { ClientOnly } from '@thestralui/use-did-finish-ssr'
import React, { useEffect } from 'react'
import { getSetting } from '../config'
import { ComponentContext } from '../contexts/ComponentContext'
import { stopAccumulatingRules } from '../helpers/insertStyleRule'
import { updateMediaListeners } from '../hooks/useMedia'
import type { AnimationDriver, ThestralUIProviderProps } from '../types'
import { ConfigRevisionCheck } from './ConfigRevisionCheck'
import { hasSafeAreaTracker, SafeAreaTracker } from './SafeAreaTracker'
import { ThestralUIRoot } from './ThestralUIRoot'
import { ThemeProvider } from './ThemeProvider'

const isProd = process.env.NODE_ENV === 'production'

// cache first theme key per config to avoid Object.keys allocation on every render
let _cachedFirstKey: string | undefined
let _cachedConfig: any

function firstThemeKey(config: any): string | undefined {
  if (config !== _cachedConfig) {
    _cachedConfig = config
    _cachedFirstKey = config?.themes ? Object.keys(config.themes)[0] : undefined
  }
  return _cachedFirstKey
}

export function ThestralUIProvider({
  children,
  disableInjectCSS,
  config,
  className,
  defaultTheme: defaultThemeProp,
  insets,
  isSubtreeRoot,
}: ThestralUIProviderProps) {
  // fall back to first theme when defaultTheme is null/undefined
  // (e.g. useColorScheme() returns null on first render in RN 0.83+)
  const defaultTheme = defaultThemeProp || firstThemeKey(config) || 'light'
  useIsomorphicLayoutEffect(() => {
    updateMediaListeners()
    if (!process.env.THESTRALUI_DID_OUTPUT_CSS) {
      return stopAccumulatingRules()
    }
  }, [])

  const memoizedInsets = React.useMemo(
    () => insets,
    [insets?.top, insets?.right, insets?.bottom, insets?.left]
  )

  const configuredAnimationDriver = config?.animations as AnimationDriver | undefined
  const defaultAnimationDriver =
    !configuredAnimationDriver || configuredAnimationDriver.isStub
      ? null
      : configuredAnimationDriver

  useEffect(() => {
    defaultAnimationDriver?.onMount?.()
  }, [])

  let contents = (
    <ComponentContext.Provider
      animationDriver={defaultAnimationDriver}
      insets={memoizedInsets}
    >
      <ThemeProvider
        defaultTheme={defaultTheme}
        className={className}
        isSubtreeRoot={isSubtreeRoot}
      >
        <ThestralUIRoot theme={defaultTheme} isRootRoot>
          {children}
        </ThestralUIRoot>
      </ThemeProvider>
    </ComponentContext.Provider>
  )

  if (getSetting('disableSSR')) {
    // never changes so conditional render fine, no re-parenting risk
    contents = <ClientOnly enabled>{contents}</ClientOnly>
  }

  return (
    <>
      {!process.env.THESTRALUI_DID_OUTPUT_CSS &&
        process.env.THESTRALUI_TARGET !== 'native' &&
        config &&
        !disableInjectCSS && (
          <style
            // react 19 feature to hoist style tags to header:
            // https://react.dev/reference/react-dom/components/style
            // @ts-ignore
            precedence="default"
            href="thestralui-css"
            key="thestralui-css"
          >
            {config.getCSS()}
          </style>
        )}

      {!isProd &&
        process.env.NODE_ENV !== 'production' &&
        process.env.THESTRALUI_TARGET !== 'native' &&
        config && <ConfigRevisionCheck config={config} />}
      {hasSafeAreaTracker() && <SafeAreaTracker />}
      {contents}
    </>
  )
}
