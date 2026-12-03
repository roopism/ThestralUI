import { Text, ToggleGroup } from 'thestralui'

export function ToggleGroupFixture() {
  return (
    <ToggleGroup type="single" disableDeactivation aria-label="Text alignment">
      {['Left', 'Center', 'Right'].map((position) => (
        <ToggleGroup.Item
          key={position}
          value={position}
          aria-label={position + ' aligned'}
        >
          <Text>{position}</Text>
        </ToggleGroup.Item>
      ))}
    </ToggleGroup>
  )
}
