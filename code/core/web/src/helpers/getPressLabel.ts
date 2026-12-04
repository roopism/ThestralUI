import { Fragment, isValidElement, type ReactNode } from 'react'
import { isThestralUIElement } from './isThestralUIElement'

// Opaque components can supply or omit text at render time. Leave their label
// to the platform, which has access to the mounted accessibility subtree.
export function getPressLabel(node: ReactNode, inline = false): string | undefined {
  if (node == null || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number' || typeof node === 'bigint')
    return String(node)
  if (Array.isArray(node)) {
    const pieces: string[] = []
    for (const child of node) {
      const text = getPressLabel(child, inline)
      if (text === undefined) return
      if (text) pieces.push(text)
    }
    return pieces.join(inline ? '' : ' ')
  }
  if (!isValidElement<Record<string, any>>(node)) return
  const props = node.props
  if (
    props['aria-hidden'] === true ||
    props['aria-hidden'] === 'true' ||
    props.accessibilityElementsHidden ||
    props.importantForAccessibility === 'no-hide-descendants' ||
    props.display === 'none' ||
    props.style?.display === 'none'
  )
    return ''
  if (props['aria-label'] || props.accessibilityLabel)
    return props['aria-label'] || props.accessibilityLabel
  if (isThestralUIElement(node) && !node.type.staticConfig.isHOC)
    return getPressLabel(props.children, inline || node.type.staticConfig.isText)
  if (
    node.type === Fragment ||
    (node.type as { $$typeof?: symbol }).$$typeof === Symbol.for('react.context')
  )
    return getPressLabel(props.children, inline)
}
