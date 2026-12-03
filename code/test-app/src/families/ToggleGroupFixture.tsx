import { Text, ToggleGroup, XGroup, YGroup, YStack } from 'thestralui'

export function ToggleGroupFixture() {
  return (
    <YStack gap="3">
      {(['horizontal', 'vertical'] as const).map((orientation) => {
        const Group = orientation === 'horizontal' ? XGroup : YGroup
        return (
          <ToggleGroup
            key={orientation}
            type="single"
            disableDeactivation
            orientation={orientation}
            aria-label={orientation + ' alignment'}
          >
            <Group>
              {['Left', 'Center', 'Right'].map((position) => (
                <Group.Item key={position}>
                  <ToggleGroup.Item value={position} aria-label={position + ' aligned'}>
                    <Text>{position}</Text>
                  </ToggleGroup.Item>
                </Group.Item>
              ))}
            </Group>
          </ToggleGroup>
        )
      })}
    </YStack>
  )
}
