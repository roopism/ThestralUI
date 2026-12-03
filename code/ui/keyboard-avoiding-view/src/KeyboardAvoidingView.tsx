import { styled, type GetProps } from '@thestralui/core'
import { YStack } from '@thestralui/stacks'

export const KeyboardAvoidingView = styled(YStack, {
  displayName: 'KeyboardAvoidingView',
  flex: 1,
})

export type KeyboardAvoidingViewProps = GetProps<typeof KeyboardAvoidingView>
