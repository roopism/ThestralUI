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
        subTitle={<ListItem.Subtitle>Review available</ListItem.Subtitle>}
        bg="background hover:background-hover"
      />
      <Separator aria-hidden />
      <ListItem role="listitem" title="Record two" subTitle="Awaiting review" />
    </YGroup>
  )
}
