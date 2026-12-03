import { Button, Card, H3, Paragraph } from 'thestralui'

export function CardFixture() {
  return (
    <Card width={260} borderWidth={1} borderColor="border-color">
      <Card.Header>
        <H3>Record summary</H3>
        <Paragraph>Three entries</Paragraph>
      </Card.Header>
      <Card.Footer>
        <Button>Inspect entries</Button>
      </Card.Footer>
    </Card>
  )
}
