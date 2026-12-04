import {
  styled,
  type GetProps,
  type RNThestralUIViewNonStyleProps,
  type StackStyleBase,
  type StaticConfigPublic,
  type TamaDefer,
  type ThestralUIComponent,
  type ThestralUIElement,
} from '@thestralui/core'
import { YStack } from '@thestralui/stacks'
import type { ReactNode } from 'react'

type ContainerProps = Omit<
  RNThestralUIViewNonStyleProps,
  'children' | 'rel' | 'download'
> & {
  children?: ReactNode
  rel?: string
  download?: boolean | string
}

export const KeyboardAvoidingView: ThestralUIComponent<
  TamaDefer,
  ThestralUIElement,
  ContainerProps,
  StackStyleBase,
  {},
  StaticConfigPublic
> = styled(YStack, {
  displayName: 'KeyboardAvoidingView',
  flex: 1,
})

export type KeyboardAvoidingViewProps = GetProps<typeof KeyboardAvoidingView>
