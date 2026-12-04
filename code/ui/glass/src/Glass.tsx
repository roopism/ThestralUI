import { createStyledHOC, styled, withStaticProperties } from '@thestralui/core'
import { YStack } from '@thestralui/stacks'
import { useSyncExternalStore } from 'react'
import { defaultTint } from './material'
import type { GlassGroupProps, GlassProps } from './types'

const GlassFrame = styled(YStack, { displayName: 'Glass' })
const GlassGroupFrame = styled(YStack, { displayName: 'GlassGroup' })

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
      return mode === 'blur' ? (
        <GlassFrame
          ref={ref as any}
          {...rest}
          backgroundColor={tint ?? defaultTint[glassStyle]}
          backdropFilter={glassStyle === 'clear' ? 'blur(8px)' : 'blur(24px)'}
        />
      ) : (
        <GlassFrame ref={ref as any} {...rest} backgroundColor={surface} />
      )
    }
  ),
  { Group: GlassGroup }
)
