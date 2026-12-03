import { ListItem, YGroup } from 'thestralui'

export function ListItemFixture() {
  return (
    <YGroup role="list">
      <ListItem
        role="listitem"
        title="Record one"
        bg="background hover:background-hover"
      />
      <ListItem role="listitem" title="Record two" />
    </YGroup>
  )
}
