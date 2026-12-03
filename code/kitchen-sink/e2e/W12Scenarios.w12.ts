import { join } from 'node:path'
import { by, device, element, expect as detoxExpect, waitFor } from 'detox'
import { readScenarios, runScenario, type Target } from '../scenarios/contract'
import { nativeTarget } from '../scenarios/hierarchy'
import { readDeviceHierarchy } from './utils/w12Hierarchy'

for (const scenario of readScenarios(join(__dirname, '../scenarios'))) {
  it(scenario.id, async () => {
    const platform = device.getPlatform()
    await device.launchApp({
      newInstance: true,
      launchArgs: {
        directUseCase: scenario.fixture,
        disableKeyboardController: true,
        detoxEnableSynchronization: 0,
      },
    })
    await waitFor(element(by.id('e2e-remount-count')))
      .toHaveText('0')
      .withTimeout(10000)
    function lookup(target: Target) {
      const node = nativeTarget(platform, readDeviceHierarchy(), target)
      const matcher = target.role === 'text' ? by.text(target.name) : by.label(node.label)
      return { node, control: element(matcher), matcher }
    }
    await runScenario(
      scenario,
      async (target) => {
        if (target.role === 'text') {
          // A decorative copy can share the visible text. The OS tree below must expose exactly one.
          await waitFor(element(by.text(target.name)).atIndex(0))
            .toBeVisible()
            .withTimeout(10000)
        }
        const { node, control, matcher } = lookup(target)
        if (target.role !== 'text')
          await waitFor(control).toBeVisible().withTimeout(10000)
        if (platform === 'ios' && ['button', 'slider'].includes(target.role)) {
          await detoxExpect(
            element(
              matcher.and(by.traits([target.role === 'slider' ? 'adjustable' : 'button']))
            )
          ).toExist()
        }
        if (platform === 'ios' && target.role === 'tab') {
          const selected = await element(matcher.and(by.traits(['selected'])))
            .getAttributes()
            .then(
              () => true,
              () => false
            )
          return { ...node, selected }
        }
        return node
      },
      async (target) => {
        await lookup(target).control.tap()
      },
      async (a, b) => {
        const nodes = readDeviceHierarchy()
        return (
          nativeTarget(platform, nodes, a).index < nativeTarget(platform, nodes, b).index
        )
      }
    )
  })
}
