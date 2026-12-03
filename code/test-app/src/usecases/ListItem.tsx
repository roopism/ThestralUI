import { ChevronRight, Star, Trash } from '@thestralui/local-icons'
import { ListItem, Theme, YStack } from 'thestralui'

function Row({ name }: { name: string }) {
  return (
    <ListItem
      id={`themed-list-item-${name}`}
      title={name}
      subTitle="Color sample"
      icon={ChevronRight}
      size="sm"
      borderRadius="3"
    />
  )
}
export function ThemedListItem() {
  return (
    <YStack role="list" gap="2">
      <Row name="default" />
      <Theme name="accent">
        <Row name="accent" />
      </Theme>
      {(['light', 'dark'] as const).map((scheme) => (
        <Theme name={scheme} key={scheme}>
          <Row name={scheme} />
          <Theme name="accent">
            <Row name={`${scheme}-accent`} />
          </Theme>
        </Theme>
      ))}
      <ListItem
        id="themed-list-item-outlined"
        variant="outlined"
        title="Outlined"
        icon={Star}
        size="sm"
      />
      <ListItem.Apply color="red-600">
        <ListItem
          id="themed-list-item-apply-color"
          title="Inherited color"
          icon={Trash}
          size="sm"
        />
      </ListItem.Apply>
      <ListItem.Apply variant="outlined" size="xs">
        <ListItem
          id="themed-list-item-apply-variant"
          title="Inherited variant"
          icon={Star}
        />
      </ListItem.Apply>
      <ListItem id="themed-list-item-child-icon" size="xl" color="red-600">
        <ListItem.Icon>
          <Star />
        </ListItem.Icon>
        <ListItem.Text>Explicit icon child</ListItem.Text>
      </ListItem>
      <ListItem
        id="themed-list-item-explicit-spacing"
        padding={0}
        paddingHorizontal={0}
        paddingVertical="3"
      >
        Spacing
      </ListItem>
    </YStack>
  )
}
