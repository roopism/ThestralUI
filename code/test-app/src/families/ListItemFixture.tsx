import { Check, ChevronRight } from '@thestralui/local-icons'
import { ListItem, Separator, YGroup } from 'thestralui'

export function ListItemFixture() {
  return (
    <YGroup role="list">
      <ListItem
        role="listitem"
        icon={Check}
        iconAfter={ChevronRight}
        title="Record one"
        subTitle={<ListItem.Subtitle opacity={0.7}>Review available</ListItem.Subtitle>}
        bg="background hover:background-hover"
      />
      <Separator aria-hidden />
      <ListItem
        role="listitem"
        title="Record two"
        subTitle="Awaiting review"
        textProps={{ opacity: 0.7 }}
      />
    </YGroup>
  )
}
