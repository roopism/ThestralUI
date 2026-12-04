import {
  useConfiguration,
  type AnimationDriverWithAnimatedNumbers,
  type ThestralUIElement,
} from '@thestralui/core'
import { useRef, useState } from 'react'
import { Button, Paragraph, YStack } from 'thestralui'

export function CSSAnimatedNumberCompletionCase() {
  const driver = useConfiguration().animationDriver as AnimationDriverWithAnimatedNumbers
  const value = driver.useAnimatedNumber(0)
  const hostRef = useRef<ThestralUIElement>(null!)
  const interpolated = useRef(false)
  const [results, publish] = useState<{ end: number; moving: boolean }[]>([])
  driver.useAnimatedNumberReaction({ value, hostRef }, (sample) => {
    if (sample > 0.5 && sample < 199.5) interpolated.current = true
  })
  function measure() {
    value.setValue(0, { type: 'direct' })
    interpolated.current = false
    value.setValue(200, { type: 'timing', duration: 300 }, () => {
      const result = { end: value.getValue(), moving: interpolated.current }
      publish((previous) => [...previous, result])
    })
  }
  const last = results.at(-1)
  return (
    <YStack ref={hostRef} padding="3" gap="2">
      <Button testID="run-trigger" onPress={measure}>
        Measure completion
      </Button>
      <Paragraph data-testid="completion-count">{results.length}</Paragraph>
      <Paragraph data-testid="value-at-finish">{last?.end}</Paragraph>
      <Paragraph data-testid="saw-intermediate">{last && String(last.moving)}</Paragraph>
    </YStack>
  )
}
