import { by, element, expect, waitFor } from 'detox'
import { safeLaunchApp } from './utils/detox'

const target = (id: string) => element(by.id(id))

for (const disableGestureHandler of [false, true]) {
  describe(`Press targets with ${disableGestureHandler ? 'responders' : 'gestures'}`, () => {
    beforeAll(async () => {
      await safeLaunchApp({
        newInstance: true,
        launchArgs: { directUseCase: 'PressTargetCase', disableGestureHandler },
      })
      await waitFor(target('trip-button')).toBeVisible().withTimeout(180000)
    })

    it('exposes the current nested text and explicit label on the press host', async () => {
      await expect(target('trip-button')).toHaveLabel('Save trip')
      await target('trip-button').tap()
      await expect(target('trip-button')).toHaveLabel('Saved trip')
      await expect(target('count-button')).toHaveLabel('Add trip')
      await expect(target('trip-tab-saved')).toHaveLabel('saved')
    })

    it('accepts the four corners of a 44 pt target around a 16 pt button', async () => {
      await expect(target('visual-frames')).toHaveText('16x16 64x40')
      let count = 0
      for (const x of [10, 53]) {
        for (const y of [10, 53]) {
          await target('count-area').tap({ x, y })
          await expect(target('trip-count')).toHaveText(String(++count))
        }
      }
    })

    it('selects a compact 64 by 40 tab from above its visible frame', async () => {
      await target('tab-area').tap({ x: 104, y: 11 })
      await expect(target('saved-trips')).toBeVisible()
    })
  })
}
