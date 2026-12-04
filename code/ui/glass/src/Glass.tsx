import { createStyledHOC, styled, withStaticProperties } from '@thestralui/core'
import { YStack } from '@thestralui/stacks'
import { useSyncExternalStore } from 'react'
import type { GlassGroupProps, GlassProps } from './types'

const GlassFrame = styled(YStack, { displayName: 'Glass' })
const GlassGroupFrame = styled(YStack, { displayName: 'GlassGroup' })

// backdrop blur and how much of the surface color shows through it, per glass style
const material = {
  regular: { backdropFilter: 'blur(24px) saturate(180%)', opacity: 60 },
  clear: { backdropFilter: 'blur(8px) saturate(140%)', opacity: 25 },
} as const

const reduceQuery = '(prefers-reduced-transparency: reduce)'
const canMatch = () => typeof window !== 'undefined' && !!window.matchMedia

function subscribe(listener: () => void) {
  if (!canMatch()) return () => {}
  const query = window.matchMedia(reduceQuery)
  query.addEventListener?.('change', listener)
  return () => query.removeEventListener?.('change', listener)
}

function canBlur() {
  if (typeof CSS === 'undefined' || !CSS.supports) return false
  return (
    CSS.supports('backdrop-filter', 'blur(1px)') ||
    CSS.supports('-webkit-backdrop-filter', 'blur(1px)')
  )
}

const getMode = () =>
  (canMatch() && window.matchMedia(reduceQuery).matches) || !canBlur() ? 'solid' : 'blur'

// the server renders the blur; a client that cannot blur or reduces transparency swaps to the solid surface
const useGlassMode = () => useSyncExternalStore(subscribe, getMode, () => 'blur' as const)

export const GlassGroup = createStyledHOC(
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
      const { backdropFilter, opacity } = material[glassStyle]
      return mode === 'blur' ? (
        <GlassFrame
          ref={ref as any}
          {...rest}
          backgroundColor={tint ?? `${surface}/${opacity}`}
          backdropFilter={backdropFilter}
        />
      ) : (
        <GlassFrame ref={ref as any} {...rest} backgroundColor={surface} />
      )
    }
  ),
  { Group: GlassGroup }
)
