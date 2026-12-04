import { createStyledHOC, isWeb, styled, View } from '@thestralui/core'
import { SizableText, type SizableTextProps } from '@thestralui/text'
import { useDirection } from '@thestralui/use-direction'
import { ActionText } from './ActionText'
import messages from './messages/en'
import type { ComponentType } from 'react'
import type { BreadcrumbItem, BreadcrumbsProps, OverflowProps } from './types'

const Frame = styled(View, { displayName: 'Breadcrumbs', render: 'nav' })
const List = styled(View, {
  render: 'ol',
  flexDirection: 'row',
  alignItems: 'center',
  flexWrap: 'wrap',
  margin: 0,
  padding: 0,
  gap: '2',
})
const Item = styled(View, {
  render: 'li',
  flexDirection: 'row',
  alignItems: 'center',
  gap: '2',
  maxWidth: '100%',
})
const LinkText = styled(ActionText, {
  color: 'color',
  textDecorationLine: 'underline',
})

export function createBreadcrumbs(
  Overflow: ComponentType<OverflowProps>,
  destinationProps: (item: BreadcrumbItem) => SizableTextProps
) {
  return createStyledHOC(
    Frame,
    (
      {
        items,
        maxItems = 5,
        size = true,
        dir,
        accessibilityLabel,
        overflowLabel,
        ...props
      }: BreadcrumbsProps,
      ref
    ) => {
      const direction = useDirection(dir)
      if (!items.length) return null

      const label = props['aria-label'] ?? accessibilityLabel ?? messages.label
      const limit = Number.isNaN(maxItems) ? 5 : Math.max(3, Math.floor(maxItems))
      const firstTrailing = items.length > limit ? items.length - limit + 2 : 1
      const separator = (
        <SizableText
          size={size}
          color="color"
          {...(isWeb
            ? { 'aria-hidden': true, dir: 'ltr' as const }
            : {
                accessible: false,
                accessibilityElementsHidden: true,
                importantForAccessibility: 'no-hide-descendants' as const,
                writingDirection: 'ltr' as const,
              })}
        >
          {messages.separator[direction]}
        </SizableText>
      )

      const renderItem = (item: BreadcrumbItem, index: number) => {
        const current = index === items.length - 1
        const accessibleName = isWeb
          ? { 'aria-label': item.accessibilityLabel }
          : { accessibilityLabel: item.accessibilityLabel }
        return (
          <Item key={index} role="listitem">
            {index > 0 && separator}
            {!current && (item.href !== undefined || item.onPress) ? (
              <LinkText size={size} {...destinationProps(item)} {...accessibleName}>
                {item.label}
              </LinkText>
            ) : (
              <SizableText
                size={size}
                {...accessibleName}
                {...(current &&
                  (isWeb
                    ? { 'aria-current': 'page' as const }
                    : {
                        accessible: true,
                        accessibilityRole: 'text' as const,
                        accessibilityState: { selected: true },
                      }))}
              >
                {item.label}
              </SizableText>
            )}
          </Item>
        )
      }

      return (
        <Frame
          {...props}
          ref={ref}
          {...(isWeb
            ? { dir: direction, 'aria-label': label }
            : {
                direction,
                role: 'navigation' as const,
                accessibilityLabel: label,
                accessible: false,
              })}
        >
          <List role="list">
            {renderItem(items[0], 0)}
            {firstTrailing > 1 && (
              <Item role="listitem">
                {separator}
                <Overflow
                  label={overflowLabel ?? messages.overflow}
                  items={items.slice(1, firstTrailing)}
                  size={size}
                  dir={direction}
                />
              </Item>
            )}
            {items
              .slice(firstTrailing)
              .map((item, index) => renderItem(item, firstTrailing + index))}
          </List>
        </Frame>
      )
    }
  )
}
