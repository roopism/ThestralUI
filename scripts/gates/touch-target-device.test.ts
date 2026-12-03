import { expect, test } from 'bun:test'
import { execFileSync, spawnSync } from 'node:child_process'
import { mkdir, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import {
  androidDisplayScale,
  checkDeviceFrames,
  targetIds,
  type DeviceFrames,
  nativeFrameFindings,
} from '../../code/kitchen-sink/e2e/utils/touchTarget'
import { proveGateRejection, runCanaryProbe } from './self-test'
import { compare } from '../lib/exceptions'

test('installs Detox instrumentation once in the pinned Expo Android template', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'w10-expo-'))
  const template = join(import.meta.dir, '../../node_modules/expo/template.tgz')
  const setup = join(
    import.meta.dir,
    '../../code/kitchen-sink/scripts/prepare-detox-android.sh'
  )
  try {
    execFileSync(
      'tar',
      [
        '-xzf',
        template,
        '--strip-components=1',
        'package/android/build.gradle',
        'package/android/app/build.gradle',
      ],
      { cwd: dir }
    )
    execFileSync('bash', [setup], { cwd: dir })
    const project = await readFile(join(dir, 'android/build.gradle'), 'utf8')
    const app = await readFile(join(dir, 'android/app/build.gradle'), 'utf8')
    expect(project).toContain('detox/Detox-android')
    expect(app).toContain(
      "testInstrumentationRunner 'androidx.test.runner.AndroidJUnitRunner'"
    )
    expect(app).toContain("androidTestImplementation('com.wix:detox:+')")
    execFileSync('bash', [setup], { cwd: dir })
    expect(await readFile(join(dir, 'android/app/build.gradle'), 'utf8')).toBe(app)
    await writeFile(join(dir, 'android/app/build.gradle'), '')
    const broken = spawnSync('bash', [setup], { cwd: dir, encoding: 'utf8' })
    expect(broken.status).toBe(1)
    expect(broken.stderr).toContain('Missing Expo Gradle block')
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})

test('Actions importer requires the current nine measured frames and rechecks the platform threshold', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'w10-device-self-test-'))
  const file = join(dir, 'touch-target-ios.json')
  const receipt: DeviceFrames = {
    platform: 'ios',
    pixelsPerUnit: 1,
    sha: 'abcde'.repeat(8),
    runId: '123',
    runAttempt: '1',
    frames: targetIds('ios').map((id) => ({
      id,
      width: 44,
      height: id === 'sizes-seed-43' ? 43 : 44,
    })),
  }
  let clean!: { code: number | null; output: string }
  const check = async (data: unknown) => {
    await writeFile(file, JSON.stringify(data))
    const result = spawnSync(
      process.execPath,
      [join(import.meta.dir, 'run.ts'), 'touch-target-device-ios'],
      {
        cwd: dir,
        encoding: 'utf8',
        env: {
          ...process.env,
          W10_DEVICE_IMPORT_DIR: dir,
          GITHUB_ACTIONS: 'true',
          GITHUB_SHA: receipt.sha,
          W10_CHECKOUT_SHA: receipt.sha,
          GITHUB_RUN_ID: receipt.runId,
          GITHUB_RUN_ATTEMPT: receipt.runAttempt,
        },
      }
    )
    const outcome = { code: result.status, output: result.stdout + result.stderr }
    if (data === receipt) clean = outcome
    return outcome
  }
  try {
    const gates = join(dir, 'scripts/gates')
    await mkdir(gates, { recursive: true })
    const name = 'touch-target-device-ios.gate.ts'
    await symlink(join(import.meta.dir, name), join(gates, name))
    expect((await check(receipt)).code).toBe(0)
    for (const bad of [
      { frames: [] },
      { frames: [...receipt.frames.slice(1), receipt.frames[1]] },
      { sha: '0'.repeat(40) },
      { runId: '12' },
      { runAttempt: '2' },
      { platform: 'android' },
      { frames: receipt.frames.map((frame) => ({ ...frame, height: 44 })) },
      { frames: receipt.frames.map((frame) => ({ ...frame, width: null })) },
    ])
      expect((await check({ ...receipt, ...bad })).code).toBe(1)
    const measured = await check({
      ...receipt,
      frames: receipt.frames.map((frame) =>
        frame.id === 'sizes-button-default' ? { ...frame, width: 43 } : frame
      ),
    })
    expect(measured.code).toBe(1)
    expect(measured.output).toContain('sizes-button-default | 43.00x44.00')
    proveGateRejection(
      'touch-target-device-ios',
      { status: clean.code, output: clean.output },
      { status: measured.code, output: measured.output },
      /sizes-button-default \| 43\.00x44\.00/
    )
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})

test('P-11 converts physical pixels using Android override density and rejects a shrunken frame', () => {
  const scale = androidDisplayScale('Physical density: 480\nOverride density: 320')
  expect(scale).toBe(2)
  expect(
    nativeFrameFindings('android', 'button', { width: 96, height: 96 }, scale)
  ).toEqual([])
  const findings = nativeFrameFindings(
    'android',
    'button',
    { width: 96, height: 95 },
    scale
  )
  expect(compare(findings, { entries: [] }).new[0]?.snippet).toBe('button | 48.00x47.50')
  expect(() => androidDisplayScale('unknown')).toThrow('density')
})

test('P-11 rejects a 43-point frame and invalid measurements on iOS', () => {
  expect(nativeFrameFindings('ios', 'button', { width: 44, height: 44 }, 1)).toEqual([])
  expect(nativeFrameFindings('ios', 'button', { width: 43, height: 44 }, 1)).toHaveLength(
    1
  )
  expect(() =>
    nativeFrameFindings('ios', 'button', { width: NaN, height: 44 }, 1)
  ).toThrow('Invalid')
})

test('the Android importer rejects a measured 47dp target among the nine calibrated frames', async () => {
  const receipt: DeviceFrames = {
    platform: 'android',
    pixelsPerUnit: 2,
    sha: 'abcde'.repeat(8),
    runId: '123',
    runAttempt: '1',
    frames: targetIds('android').map((id) => ({
      id,
      width: 96,
      height: id === 'sizes-seed-47' ? 94 : 96,
    })),
  }
  const inspect = () => checkDeviceFrames(receipt, 'android', receipt)
  const clean = await runCanaryProbe(inspect)
  const button = receipt.frames.find((frame) => frame.id === 'sizes-button-default')!
  button.width = 94
  proveGateRejection(
    'touch-target-device-android',
    clean,
    await runCanaryProbe(inspect),
    /sizes-button-default \| 47\.00x48\.00/
  )
})
