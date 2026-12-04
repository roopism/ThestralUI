import { by, device, element, waitFor } from 'detox'
import { assertNamedField } from '../scenarios/hierarchy'
import { readDeviceHierarchy } from './utils/w12Hierarchy'

it('the labelled workspace field owns input focus', async () => {
  await device.launchApp({
    newInstance: true,
    launchArgs: {
      directUseCase: 'W12Field',
      disableKeyboardController: true,
      detoxEnableSynchronization: 0,
    },
  })
  const field = element(by.id('w12-field'))
  await waitFor(field).toBeVisible().withTimeout(10000)
  await field.tap()
  await waitFor(field).toBeFocused().withTimeout(10000)
  assertNamedField(device.getPlatform(), readDeviceHierarchy())
})
