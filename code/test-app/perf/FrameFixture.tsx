import { useState } from 'react'
import {
  Button,
  Paragraph,
  ScrollView,
  ThestralUIProvider,
  YStack,
  styled,
} from 'thestralui'
import config from '../src/thestralui.config'

const Row = styled(Paragraph, { paddingVertical: 10, fontSize: 16 })

export default function FrameFixture() {
  const [count, setCount] = useState(0)
  return (
    <ThestralUIProvider config={config} defaultTheme="light">
      <YStack flex={1} paddingTop={48} paddingHorizontal={12} paddingBottom={32}>
        <Button
          testID="frame-review"
          accessibilityLabel="Review item"
          transition="quick"
          scale="1 press:0.94"
          onPress={() => setCount((value) => value + 1)}
        >
          Review item
        </Button>
        <Paragraph testID="frame-count">Reviewed {count}</Paragraph>
        <ScrollView testID="frame-scroll">
          {Array.from({ length: 200 }, (_, index) => (
            <Row key={index} testID={'frame-row-' + index}>
              Inventory item {index + 1}
            </Row>
          ))}
        </ScrollView>
      </YStack>
    </ThestralUIProvider>
  )
}
