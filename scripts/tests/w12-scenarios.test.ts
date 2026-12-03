import { expect, test } from 'bun:test'
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { readScenarios, runScenario } from '../../code/kitchen-sink/scenarios/contract'
import {
  androidHierarchy,
  assertAppearance,
  assertNamedField,
  iosHierarchy,
  nativeTarget,
} from '../../code/kitchen-sink/scenarios/hierarchy'

const directory = resolve('code/kitchen-sink/scenarios')
const scenarios = readScenarios(directory)

test('T-28 rejects an unsupported verb in a registered family', () => {
  const temp = mkdtempSync(join(tmpdir(), 'thestralui-w12-scenario-'))
  try {
    cpSync(directory, temp, { recursive: true })
    const path = join(temp, 'button.json')
    const changed = JSON.parse(readFileSync(path, 'utf8'))
    changed.steps[0].act = 'ignore'
    writeFileSync(path, JSON.stringify(changed))
    expect(() => readScenarios(temp)).toThrow('unknown action')
  } finally {
    rmSync(temp, { recursive: true, force: true })
  }
})

test('T-29 rejects reversed reading order', async () => {
  const scenario = scenarios.find((s) => s.fixture === 'W12ListItem')!
  await expect(
    runScenario(
      scenario,
      async () => ({ visible: true }),
      async () => {},
      async () => false
    )
  ).rejects.toThrow(scenario.id)
})

test('T-30 rejects impostors and duplicate accessible names in live dump formats', () => {
  const target = { role: 'checkbox', name: 'Notifications' } as const
  const node =
    '<node class="android.widget.CheckBox" content-desc="Notifications" checkable="true" checked="false" enabled="true"/>'
  const dump = (nodes: string) =>
    androidHierarchy('<?xml version="1.0"?><hierarchy>' + nodes + '</hierarchy>')
  expect(nativeTarget('android', dump(node), target).checked).toBe(false)
  expect(() =>
    nativeTarget('android', dump(node.replace('CheckBox', 'TextView')), target)
  ).toThrow('Android class')
  expect(() => nativeTarget('android', dump(node + node), target)).toThrow(
    'expected one accessibility node'
  )
  const ios = (value: string) =>
    iosHierarchy(
      JSON.stringify({
        children: [
          { attributes: { accessibilityText: target.name, value, enabled: 'true' } },
        ],
      })
    )
  expect(nativeTarget('ios', ios('checkbox, checked'), target).checked).toBe(true)
  expect(() => nativeTarget('ios', ios('button, checked'), target)).toThrow(
    'invalid iOS role'
  )
})

test('T-31 requires the renderer to report a checked control after activation', async () => {
  const s = scenarios.find((s) => s.fixture === 'W12Checkbox')!
  await expect(
    runScenario(
      s,
      async () => ({ visible: true, checked: false }),
      async () => {},
      async () => true
    )
  ).rejects.toThrow(s.id)
})

test('T-30 rejects duplicate labelled fields and lost input focus', () => {
  const input = {
    class: 'android.widget.EditText',
    'content-desc': 'Workspace name',
    enabled: 'true',
    focused: 'true',
  }
  assertNamedField('android', [input])
  expect(() => assertNamedField('android', [input, input])).toThrow('one control')
  expect(() => assertNamedField('android', [{ ...input, focused: 'false' }])).toThrow(
    'input focus'
  )
})

test('T-33 and P-12 reject truncated text, an incorrect scheme, or an unscaled journey', () => {
  expect(() =>
    assertAppearance('appearance-dark', 'dark', 2, 'Incomplete description')
  ).toThrow('truncated')
  expect(() =>
    assertAppearance('appearance-light', 'dark', 2, 'Complete description')
  ).toThrow('scheme')
  expect(() =>
    assertAppearance('appearance-dark', 'dark', 1, 'Complete description')
  ).toThrow('scale')
})
