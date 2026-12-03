import { ScrollView } from '@thestralui/scroll-view'
import { useRef, useState } from 'react'
import { Text, XStack, YStack } from 'thestralui'
import { Button } from '../components/Button'

export function ScrollViewRefCase() {
  const viewport = useRef<ScrollView>(null)
  const [message, report] = useState('ready')
  const commands = [
    ['scroll-to-btn', 'Scroll 200px', () => {
      if (!viewport.current?.scrollTo) return 'no-scrollTo-method'
      viewport.current.scrollTo({ y: 200, x: 0, animated: false })
      return 'scrolled-to-200'
    }],
    ['scroll-to-end-btn', 'Scroll to end', () => {
      if (!viewport.current?.scrollToEnd) return 'no-scrollToEnd-method'
      viewport.current.scrollToEnd({ animated: false })
      return 'scrolled-to-end'
    }],
    ['get-node-btn', 'Inspect node', () => {
      if (!viewport.current?.getScrollableNode) return 'no-getScrollableNode-method'
      return typeof HTMLElement !== 'undefined' && viewport.current.getScrollableNode() instanceof HTMLElement
        ? 'got-scrollable-node' : 'invalid-node'
    }],
  ] as const
  return (
    <YStack height={400} gap="2">
      <XStack gap="2">
        {commands.map(([id, label, invoke]) => <Button key={id} id={id} testID={id} size="sm" onPress={() => report(invoke())}>{label}</Button>)}
      </XStack>
      <Text testID="status" id="status">{message}</Text>
      <ScrollView ref={viewport} flex={1} id="test-scrollview" testID="test-scrollview" bg="background">
        {Array.from({length: 50}, (_, row) => <Text padding="2" key={row} id={`item-${row}`}>Row {row}</Text>)}
      </ScrollView>
    </YStack>
  )
}
