import {
  createStyledHOC,
  getTokenValue,
  styled,
  useThemeName,
  withStaticProperties,
} from '@thestralui/core'
import type { Token } from '@thestralui/core'
import { YStack } from '@thestralui/stacks'
import { useSyncExternalStore } from 'react'
import { AccessibilityInfo } from 'react-native'
import { defaultTint } from './material'
import { loadGlassModules } from './nativeModules'
import type { GlassGroupProps, GlassProps } from './types'

const { GlassView, GlassContainer, BlurView } = loadGlassModules()

const GlassFrame = styled(YStack, { displayName: 'Glass' })
const GlassGroupFrame = styled(YStack, { displayName: 'GlassGroup' })
// pass the native view's own props through untouched (the style pipeline drops colorScheme)
const liquidProps = new Set(['glassEffectStyle', 'isInteractive', 'colorScheme'])
const LiquidFrame =
  GlassView &&
  styled(
    GlassView,
    { displayName: 'Glass', overflow: 'hidden' },
    { inlineProps: liquidProps }
  )
const LiquidGroupFrame =
  GlassContainer &&
  styled(
    GlassContainer,
    { displayName: 'GlassGroup' },
    { inlineProps: new Set(['spacing']) }
  )
const BlurFrame =
  BlurView &&
  styled(
    BlurView,
    { displayName: 'Glass', overflow: 'hidden' },
    { inlineProps: new Set(['tint', 'intensity']) }
  )
const GlassTint = styled(YStack, {
  position: 'absolute',
  inset: 0,
  pointerEvents: 'none',
})

// Expo's light chrome draws white on Android at 0.97 × intensity (62 → 60%, 26 → 25%).
const blurMaterial = {
  regular: {
    light: 'systemMaterialLight',
    dark: 'systemMaterialDark',
    intensity: 80,
    whiteIntensity: 62,
  },
  clear: {
    light: 'systemUltraThinMaterialLight',
    dark: 'systemUltraThinMaterialDark',
    intensity: 50,
    whiteIntensity: 26,
  },
} as const

// one Reduce Transparency subscription shared by every Glass
let reduced = false
let started = false
const listeners = new Set<() => void>()

function setReduced(value: boolean) {
  if (value === reduced) return
  reduced = value
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  if (!started) {
    started = true
    let changed = false
    AccessibilityInfo.addEventListener?.('reduceTransparencyChanged', (value) => {
      changed = true
      setReduced(value)
    })
    // a live change wins over a slower initial answer
    AccessibilityInfo.isReduceTransparencyEnabled?.().then(
      (value) => changed || setReduced(value),
      () => {}
    )
  }
  return () => {
    listeners.delete(listener)
  }
}

const useReduceTransparency = () =>
  useSyncExternalStore(
    subscribe,
    () => reduced,
    () => reduced
  )

const GlassGroup = createStyledHOC(
  GlassGroupFrame,
  ({ spacing, ...rest }: GlassGroupProps, ref) => {
    const reduce = useReduceTransparency()
    return LiquidGroupFrame && !reduce ? (
      <LiquidGroupFrame
        ref={ref}
        {...rest}
        spacing={
          typeof spacing === 'string'
            ? getTokenValue(spacing as Token, 'space')
            : typeof spacing === 'number'
              ? spacing
              : undefined
        }
      />
    ) : (
      <GlassGroupFrame ref={ref as any} {...rest} />
    )
  }
)

export const Glass = withStaticProperties(
  createStyledHOC(
    GlassFrame,
    (
      {
        glassStyle = 'regular',
        tint,
        interactive = false,
        surface,
        children,
        ...rest
      }: GlassProps,
      ref
    ) => {
      const reduce = useReduceTransparency()
      const scheme = useThemeName().startsWith('dark') ? 'dark' : 'light'

      if (LiquidFrame && !reduce) {
        return (
          <LiquidFrame
            ref={ref}
            {...rest}
            glassEffectStyle={glassStyle}
            isInteractive={interactive}
            colorScheme={scheme}
          >
            {/* UIKit adapts its effect tint to the backdrop. Paint the authored alpha above it. */}
            <GlassTint backgroundColor={tint ?? defaultTint[glassStyle]} />
            {children}
          </LiquidFrame>
        )
      }

      if (BlurFrame && !reduce) {
        const material = blurMaterial[glassStyle]
        return (
          <BlurFrame
            ref={ref}
            {...rest}
            tint={tint ? material[scheme] : 'systemChromeMaterialLight'}
            intensity={tint ? material.intensity : material.whiteIntensity}
          >
            {tint ? <GlassTint backgroundColor={tint} /> : null}
            {children}
          </BlurFrame>
        )
      }

      return (
        <GlassFrame ref={ref as any} {...rest} backgroundColor={surface ?? 'background'}>
          {children}
        </GlassFrame>
      )
    }
  ),
  { Group: GlassGroup }
)
