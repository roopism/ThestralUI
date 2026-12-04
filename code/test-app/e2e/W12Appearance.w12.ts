import { expect } from '@jest/globals'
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
  const scale = Number(await label('w12-scale'))
  assertAppearance(
    journey,
    await label('w12-appearance'),
    scale,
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

  const action = element(by.id('w12-trip-action'))
  await waitFor(action)
    .toBeVisible()
    .whileElement(by.id('w12-journey-scroll'))
    .scroll(160, 'down')
  const frame = async (id: string) => {
    const attrs = await element(by.id(id)).getAttributes()
    if (!('frame' in attrs)) throw Error('Missing frame for ' + id)
    return attrs.frame
  }
  const enlarged = journey !== 'workspace-light'
  if (enlarged && device.getPlatform() === 'ios') expect(scale).toBeCloseTo(3.571, 3)
  const titleID = enlarged ? 'w12-trip-wrapped' : 'w12-trip-title'
  await waitFor(element(by.id(titleID)))
    .toExist()
    .withTimeout(10000)
  const row = await frame('w12-trip')
  const title = await frame(titleID)
  const edit = await frame('w12-trip-action')
  for (const child of [title, edit]) {
    expect(child.width).toBeGreaterThan(0)
    expect(child.height).toBeGreaterThan(0)
    expect(child.x).toBeGreaterThanOrEqual(row.x)
    expect(child.x + child.width).toBeLessThanOrEqual(row.x + row.width)
    expect(child.y).toBeGreaterThanOrEqual(row.y)
    expect(child.y + child.height).toBeLessThanOrEqual(row.y + row.height)
  }
  if (enlarged) {
    expect(edit.y).toBeGreaterThanOrEqual(title.y + title.height)
  } else {
    expect(edit.x).toBeGreaterThanOrEqual(title.x + title.width)
  }
  await action.tap()
  await waitFor(element(by.id('w12-trip-edited')))
    .toHaveText('Trip edited')
    .withTimeout(10000)
})
