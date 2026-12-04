import { Accordion, Text } from 'thestralui'

export function AccordionFixture() {
  return (
    <Accordion type="single" collapsible width={280}>
      <Accordion.Item value="details">
        <Accordion.Header>
          <Accordion.Trigger>
            <Text>Inspection details</Text>
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>
          <Text>Panel contents are visible.</Text>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  )
}
