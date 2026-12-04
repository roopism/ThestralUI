import {
  createStyledHOC,
  getTokenValue,
  getTokens,
  styled,
  useTheme,
  useThemeName,
  variableToString,
  withStaticProperties,
} from '@thestralui/core'
import type { Token } from '@thestralui/core'
import { YStack } from '@thestralui/stacks'
import { useSyncExternalStore } from 'react'
import { AccessibilityInfo } from 'react-native'
import { loadGlassModules } from './nativeModules'
import type { GlassGroupProps, GlassProps } from './types'

const { GlassView, GlassContainer, BlurView } = loadGlassModules()

const GlassFrame = styled(YStack, { displayName: 'Glass' })
const GlassGroupFrame = styled(YStack, { displayName: 'GlassGroup' })
const LiquidFrame = GlassView && styled(GlassView, { displayName: 'Glass' })
const LiquidGroupFrame =
  GlassContainer && styled(GlassContainer, { displayName: 'GlassGroup' })
const BlurFrame = BlurView && styled(BlurView, { displayName: 'Glass', overflow: 'hidden' })
const GlassTint = styled(YStack, { position: 'absolute', inset: 0, pointerEvents: 'none' })

// expo-blur material and strength per glass style, matched to the theme's scheme
const blurMaterial = {
  regular: { light: 'systemMaterialLight', dark: 'systemMaterialDark', intensity: 80 },
  clear: {
    light: 'systemUltraThinMaterialLight',
    dark: 'systemUltraThinMaterialDark',
    intensity: 50,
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
  useSyncExternalStore(subscribe, () => reduced, () => reduced)

function useColor(token: string | undefined) {
  const theme = useTheme()
  if (!token) return undefined
  const value = theme[token] ?? getTokens().color[token]
  return value ? variableToString(value) : token
}

export const GlassGroup = createStyledHOC(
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
      const tintColor = useColor(tint)

      if (LiquidFrame && !reduce) {
        return (
          <LiquidFrame
            ref={ref}
            {...rest}
            glassEffectStyle={glassStyle}
            tintColor={tintColor}
            isInteractive={interactive}
            colorScheme={scheme}
          >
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
            tint={material[scheme]}
            intensity={material.intensity}
          >
            {tint ? <GlassTint backgroundColor={tint} /> : null}
            {children}
          </BlurFrame>
        )
      }

      return (
        <GlassFrame ref={ref as any} {...rest} backgroundColor={surface ?? '$background'}>
          {children}
        </GlassFrame>
      )
    }
  ),
  { Group: GlassGroup }
)
