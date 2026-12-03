import { by, device, element, expect as detoxExpect, waitFor } from 'detox'
import { assertAppearance } from '../scenarios/hierarchy'
const journey = process.env.W12_JOURNEY || 'workspace-light'

it(journey, async () => {
  await device.launchApp({
    newInstance: true,
    launchArgs: {
      directUseCase: 'W12Appearance',
      disableKeyboardController: true,
      detoxEnableSynchronization: 0,
    },
  })
  const label = async (id: string) => {
    const attrs = await element(by.id(id)).getAttributes()
    if ('elements' in attrs) throw Error('duplicate ' + id)
    return attrs.text ?? attrs.label ?? ''
  }
  await waitFor(element(by.id('w12-layout')))
    .toHaveText('Complete description')
    .withTimeout(10000)
  assertAppearance(
    journey,
    await label('w12-appearance'),
    Number(await label('w12-scale')),
    await label('w12-layout')
  )
  await detoxExpect(element(by.id('w12-description'))).toBeVisible()
  await waitFor(element(by.id('w12-confirm')))
    .toBeVisible()
    .whileElement(by.id('w12-journey-scroll'))
    .scroll(160, 'down')
  await element(by.id('w12-confirm')).tap()
  await waitFor(element(by.id('w12-confirmed')))
    .toBeVisible()
    .whileElement(by.id('w12-journey-scroll'))
    .scroll(160, 'down')
})
