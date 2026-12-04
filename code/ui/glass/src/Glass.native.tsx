import {
  createStyledHOC,
  getTokenValue,
  isAndroid,
  styled,
  useThemeName,
  View,
  withStaticProperties,
} from '@thestralui/core'
import type { GetProps, Token } from '@thestralui/core'
import { YStack } from '@thestralui/stacks'
import { useSyncExternalStore } from 'react'
import {
  AccessibilityInfo,
  StyleSheet,
  type ViewProps,
  type ViewStyle,
} from 'react-native'
import { defaultTint } from './material'
import { loadGlassModules } from './nativeModules'
import type { GlassGroupProps, GlassProps } from './types'

const { GlassView, GlassContainer, BlurView } = loadGlassModules()

const GlassFrame = styled(YStack, { displayName: 'Glass' })
const GlassGroupFrame = styled(YStack, { displayName: 'GlassGroup' })

function LiquidSurface({
  style,
  glassEffectStyle,
  isInteractive,
  colorScheme,
  children,
  ...props
}: Omit<GetProps<typeof View>, 'style'> & {
  style?: ViewProps['style']
  glassEffectStyle: GlassProps['glassStyle']
  isInteractive: boolean
  colorScheme: 'dark' | 'light'
}) {
  // UIKit draws the refracted rim using its own corner geometry. Mirror only
  // the resolved shape; layout, padding and events belong to the outer view.
  const resolved = StyleSheet.flatten(style)
  const shape: Record<string, unknown> = {}
  for (const key in resolved) {
    if (key.startsWith('border') && (key.endsWith('Radius') || key === 'borderCurve')) {
      shape[key] = resolved[key as keyof ViewStyle]
    }
  }
  return (
    <View {...props} style={style}>
      {GlassView && (
        <GlassView
          style={[StyleSheet.absoluteFill, shape]}
          glassEffectStyle={glassEffectStyle}
          isInteractive={isInteractive}
          colorScheme={colorScheme}
        />
      )}
      <NeutralBackdrop />
      {children}
    </View>
  )
}

// pass the native view's own props through untouched (the style pipeline drops colorScheme)
const liquidProps = new Set(['glassEffectStyle', 'isInteractive', 'colorScheme'])
const LiquidFrame =
  GlassView &&
  styled(
    (globalThis as any).nativeFabricUIManager ? LiquidSurface : GlassView,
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
// Fabric blends against the rendered effect when these are siblings. UIKit
// isolates its content view, so a blend plane inside the effect would be opaque.
const NeutralBackdrop = styled(GlassTint, {
  backgroundColor: 'white',
  mixBlendMode: 'saturation',
})

// On iOS intensity controls the blur effect. Android's light chrome draws white
// at 0.97 × intensity, giving alpha bytes 153 (regular) and 64 (clear).
const blurMaterial = {
  regular: { intensity: 80, androidWhiteIntensity: 62 },
  clear: { intensity: 50, androidWhiteIntensity: 26 },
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
      const fill = tint ?? defaultTint[glassStyle]

      if (LiquidFrame && !reduce) {
        return (
          <LiquidFrame
            ref={ref}
            {...rest}
            glassEffectStyle={glassStyle}
            isInteractive={interactive}
            colorScheme={scheme}
          >
            <GlassTint backgroundColor={fill} />
            {children}
          </LiquidFrame>
        )
      }

      if (BlurFrame && !reduce) {
        const material = blurMaterial[glassStyle]
        // Android's fallback already paints a fill. Clear it for an authored tint.
        const androidIntensity = tint == null ? material.androidWhiteIntensity : 0
        const overlay = isAndroid ? tint : fill
        return (
          <BlurFrame
            ref={ref}
            {...rest}
            tint={
              isAndroid ? 'systemChromeMaterialLight' : 'systemUltraThinMaterialLight'
            }
            intensity={isAndroid ? androidIntensity : material.intensity}
          >
            {overlay != null ? <GlassTint backgroundColor={overlay} /> : null}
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
