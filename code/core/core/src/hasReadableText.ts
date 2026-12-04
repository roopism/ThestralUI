import { isValidElement, type ReactNode } from 'react'

/** Whether custom control content supplies words in place of the default glyph. */
export function hasReadableText(node: ReactNode): boolean {
  if (typeof node === 'string' || typeof node === 'number')
    return /[\p{L}\p{N}]/u.test(String(node))
  if (Array.isArray(node)) return node.some(hasReadableText)
  return (
    isValidElement<{ children?: ReactNode; 'aria-hidden'?: boolean | 'true' | 'false' }>(
      node
    ) &&
    String(node.props['aria-hidden']) !== 'true' &&
    hasReadableText(node.props.children)
  )
}
