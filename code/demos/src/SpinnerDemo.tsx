import { Spinner, YStack } from 'thestralui'

export function SpinnerDemo() {
  return (
    <YStack p="3" gap="4" items="center">
      <Spinner size="small" color="green-600" />
      <Spinner size="large" color="yellow-500" />
    </YStack>
  )
}
