import { SizableText, Spinner, YStack } from 'thestralui'

const custom = [
  ['custom-red', 'customRed'],
  ['custom-blue', 'customBlue'],
  ['custom-green', 'customGreen'],
  ['test-different', 'testsomethingdifferent'],
] as const

export function SpinnerCustomColors() {
  return (
    <YStack gap="4" p="4">
      <Spinner id="spinner-default" />
      {custom.map(([id, token]) => (
        <Spinner key={id} id={`spinner-${id}`} color={token} />
      ))}
      <SizableText id="palette-reference" color="green-600">
        Palette reference
      </SizableText>
      <Spinner color="green-600" id="spinner-palette" />
    </YStack>
  )
}
