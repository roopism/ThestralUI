import { Button, Text, Tooltip } from 'thestralui'

export function TooltipFixture() {
  return (
    <Tooltip placement="top-end">
      <Tooltip.Trigger asChild>
        <Button>Target</Button>
      </Tooltip.Trigger>
      <Tooltip.Content>
        <Tooltip.Arrow />
        <Text>Top end</Text>
      </Tooltip.Content>
    </Tooltip>
  )
}
