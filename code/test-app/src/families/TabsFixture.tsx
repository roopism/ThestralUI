import { Button, Separator, Tabs, Text, YStack, style } from 'thestralui'
import { useState } from 'react'
import { Tabs as TabsBehavior } from 'thestralui/unstyled'
const selectedTab = style({ backgroundColor: 'color-3' })
const sections = ['Profile', 'Connections', 'Notifications']
export function TabsFixture() {
  const [vertical, setVertical] = useState(false)
  const Root = vertical ? TabsBehavior : Tabs
  return (
    <YStack gap="3">
      <Button onPress={() => setVertical(!vertical)}>
        {vertical ? 'Horizontal' : 'Vertical'}
      </Button>
      <Root defaultValue={sections[0]} orientation={vertical ? 'vertical' : 'horizontal'}>
        <Tabs.List aria-label="Settings sections">
          {sections.map((section) => (
            <Tabs.Tab
              key={section}
              testID={`settings-tab-${section}`}
              value={section}
              activeStyle={selectedTab}
            >
              {section}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        <Separator vertical={vertical} />
        {sections.map((section) => (
          <Tabs.Content key={section} value={section}>
            <Text testID={`settings-content-${section}`}>{section}</Text>
          </Tabs.Content>
        ))}
      </Root>
    </YStack>
  )
}
