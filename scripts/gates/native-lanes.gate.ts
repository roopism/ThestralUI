import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { accessSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  checkFlow,
  devices,
  kitchen,
  readRoster,
  requireProfileOwner,
  verifyParity,
} from '../native-lanes/contracts'
import { flowFiles } from '../native-lanes/maestro'
import { loadBaseline, type Violation } from '../lib/exceptions'
import type { Gate } from './run'

function collectIds(dirs: string[]) {
  const ids = new Set<string>()
  for (const dir of dirs) {
    for (const path of new Bun.Glob('**/*.{js,jsx,ts,tsx}').scanSync(dir)) {
      const source = readFileSync(join(dir, path), 'utf8')
      for (const match of source.matchAll(/\btestID\s*=\s*["']([^"']+)["']/g))
        ids.add(match[1])
      if (source.includes('testID={`toast-item-${index}`}')) ids.add('toast-item-0')
    }
  }
  return ids
}

export default {
  name: 'native-lanes',
  description:
    'Validate portable scenarios, device contracts, profile ownership and Maestro flows. Run selected W12 acceptance lanes.',
  async run() {
    const violations: Violation[] = []
    const notes: string[] = []
    readRoster(process.cwd())
    const policy = readFileSync('.github/CODEOWNERS', 'utf8')
    for (const file of [
      kitchen + '/e2e/android-profiles.json',
      'scripts/native-lanes/android.ts',
      'scripts/native-lanes/ios.ts',
    ]) {
      requireProfileOwner(policy, file)
    }
    const app = JSON.parse(readFileSync(kitchen + '/app.json', 'utf8')).expo
    assert.equal(app.android.package, app.ios.bundleIdentifier)
    const kitchenIds = collectIds([kitchen + '/src', 'code/demos/src'])
    const registry = readFileSync(kitchen + '/src/usecases/index.native.ts', 'utf8')
    const navigation = readFileSync(
      kitchen + '/src/features/testcases/screen.tsx',
      'utf8'
    )
    if (navigation.includes('testID={`test-case-${page}`}')) {
      for (const match of registry.matchAll(/^\s+(\w+): \(\) =>/gm))
        kitchenIds.add('test-case-' + match[1])
    }
    const consumer = 'scripts/native-lanes/consumer'
    const consumerId = JSON.parse(readFileSync(consumer + '/app.json', 'utf8')).expo
    assert.equal(consumerId.android.package, consumerId.ios.bundleIdentifier)
    const consumerIds = collectIds([consumer])
    for (const path of flowFiles()) {
      const packed = path.startsWith(consumer + '/')
      for (const snippet of checkFlow(
        readFileSync(path, 'utf8'),
        packed ? consumerId.android.package : app.android.package,
        packed ? consumerIds : kitchenIds
      )) {
        violations.push({ path, rule: 'maestro-flow', snippet })
      }
    }
    if (violations.length && !(await loadBaseline('native-lanes')).entries.length)
      return { violations, notes }
    const run = (args: string[], cwd = '.', env = process.env) =>
      execFileSync('bun', args, { cwd, env, stdio: 'inherit' })
    const selfTests = [
      './scripts/gates/native-lanes.test.ts',
      './scripts/gates/ios-native.test.ts',
      './scripts/native-lanes/android.test.ts',
      './scripts/tests/w12-scenarios.test.ts',
    ]
    for (const file of selfTests) accessSync(file)
    run(['test', ...selfTests])
    run(
      [
        'x',
        'vitest',
        'run',
        '-c',
        '../../packages/vite-plugin-internal/src/vite.config.ts',
        'W12Scenarios.native.test.tsx',
      ],
      'code/ui/components-test',
      { ...process.env, THESTRALUI_TARGET: 'native' }
    )
    run(
      [
        'x',
        'vitest',
        'run',
        '-c',
        '../../packages/vite-plugin-internal/src/vite.config.ts',
        'W12Scenarios.web.test.tsx',
      ],
      'code/ui/components-test',
      {
        ...process.env,
        THESTRALUI_TARGET: 'web',
        DISABLE_REACT_NATIVE: '1',
        TEST_ENVIRONMENT: 'jsdom',
      }
    )
    const lane = process.env.W12_LANE
    if (lane === 'maestro') {
      const { W12_MAESTRO_ZIP, W12_MAESTRO_DIR } = process.env
      assert(
        W12_MAESTRO_ZIP && W12_MAESTRO_DIR,
        'Supply the Maestro archive and a fresh tool directory'
      )
      run(['scripts/native-lanes/maestro.ts', W12_MAESTRO_ZIP, W12_MAESTRO_DIR])
    } else if (lane === 'web') {
      run(['x', 'playwright', 'test', '-c', 'playwright.w12.config.ts'], kitchen)
    } else if (lane === 'parity' || devices.some((profile) => profile === lane)) {
      const evidence = process.env.W12_EVIDENCE_DIR
      assert(evidence, 'W12_EVIDENCE_DIR is required for ' + lane)
      if (lane === 'parity') verifyParity(process.cwd(), evidence)
      else if (lane === 'ios') run(['scripts/native-lanes/ios.ts', evidence])
      else run(['scripts/native-lanes/android.ts', lane!, evidence])
    } else {
      assert(!lane, 'Unknown W12_LANE ' + lane)
      notes.push(
        'Ran offline checks, the RN renderer and the web DOM suite. W12_LANE selects maestro, web, ios, standard, low-end or parity. CI requires every lane.'
      )
    }
    return { violations, notes }
  },
} satisfies Gate
