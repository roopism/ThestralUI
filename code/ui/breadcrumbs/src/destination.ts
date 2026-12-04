import type { BreadcrumbItem } from './types'

export function destinationProps({ href, onPress }: BreadcrumbItem) {
  return href === undefined
    ? { render: 'button' as const, type: 'button' as const, onPress }
    : { render: 'a' as const, href, onPress }
}
