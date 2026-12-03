import type { GetProps, GetRef } from '@thestralui/web'
import { styled } from '@thestralui/web'
import { WebScrollView } from './WebScrollView'

export const ScrollView = styled(
  WebScrollView,
  {
    displayName: 'ScrollView',
    scrollEnabled: true,
  },
  {
    acceptsClassName: true,
    neverFlatten: true,
  }
)

export type ScrollView = GetRef<typeof ScrollView>

export type ScrollViewProps = GetProps<typeof ScrollView>
