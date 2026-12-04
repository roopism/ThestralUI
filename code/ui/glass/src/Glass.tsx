import { createStyledHOC, styled, withStaticProperties } from '@thestralui/core'
import { YStack } from '@thestralui/stacks'
import { useSyncExternalStore } from 'react'
import { defaultTint } from './material'
import type { GlassGroupProps, GlassProps } from './types'

const GlassFrame = styled(YStack, { displayName: 'Glass' })
const GlassGroupFrame = styled(YStack, { displayName: 'GlassGroup' })

// A single 24px blur in Firefox can lose alpha even on a flat, opaque
// backdrop. Desaturate first, then blur with two passes of the same total variance.
const regularPass = `blur(${24 / Math.SQRT2}px)`
const filters = {
  regular: { blur: 'blur(24px)', neutral: `grayscale(1) ${regularPass} ${regularPass}` },
  clear: { blur: 'blur(8px)', neutral: 'blur(8px) grayscale(1)' },
}
const neutralQuery =
  `(backdrop-filter: ${filters.regular.neutral}) or ` +
  `(-webkit-backdrop-filter: ${filters.regular.neutral})`

const reduceQuery = '(prefers-reduced-transparency: reduce)'
const canMatch = () => typeof window !== 'undefined' && !!window.matchMedia

function subscribe(listener: () => void) {
  if (!canMatch()) return () => {}
  const query = window.matchMedia(reduceQuery)
  query.addEventListener?.('change', listener)
  return () => query.removeEventListener?.('change', listener)
}

function getMode() {
  if (
    (canMatch() && window.matchMedia(reduceQuery).matches) ||
    typeof CSS === 'undefined' ||
    !CSS.supports
  ) {
    return 'solid'
  }
  // Probe the full filter list so a browser that only accepts blur keeps its material.
  if (CSS.supports(neutralQuery)) return 'neutral'
  return CSS.supports('backdrop-filter', 'blur(1px)') ||
    CSS.supports('-webkit-backdrop-filter', 'blur(1px)')
    ? 'blur'
    : 'solid'
}

// the server renders the blur; a client that cannot blur or reduces transparency swaps to the solid surface
const useGlassMode = () =>
  useSyncExternalStore(subscribe, getMode, () => 'neutral' as const)

const GlassGroup = createStyledHOC(
  GlassGroupFrame,
  ({ spacing: _spacing, ...rest }: GlassGroupProps, ref) => (
    <GlassGroupFrame ref={ref as any} {...rest} />
  )
)

export const Glass = withStaticProperties(
  createStyledHOC(
    GlassFrame,
    (
      {
        glassStyle = 'regular',
        tint,
        interactive: _interactive,
        surface = 'background',
        ...rest
      }: GlassProps,
      ref
    ) => {
      const mode = useGlassMode()
      return mode !== 'solid' ? (
        <GlassFrame
          ref={ref as any}
          {...rest}
          backgroundColor={tint ?? defaultTint[glassStyle]}
          backdropFilter={filters[glassStyle][mode]}
        />
      ) : (
        <GlassFrame ref={ref as any} {...rest} backgroundColor={surface} />
      )
    }
  ),
  { Group: GlassGroup }
)
