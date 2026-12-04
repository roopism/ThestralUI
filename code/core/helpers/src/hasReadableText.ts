import { isValidElement, type ReactNode } from 'react'

/** Whether a close control supplies words of its own in place of its default icon. */
export function hasReadableText(node: ReactNode): boolean {
  if (typeof node === 'string' || typeof node === 'number')
    return /[\p{L}\p{N}]/u.test(String(node))
  if (Array.isArray(node)) return node.some(hasReadableText)
  return (
    isValidElement<{ children?: ReactNode; 'aria-hidden'?: boolean | 'true' | 'false' }>(
      node
    ) &&
    node.props['aria-hidden'] !== true &&
    node.props['aria-hidden'] !== 'true' &&
    hasReadableText(node.props.children)
  )
}
