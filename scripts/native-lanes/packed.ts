import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { cp, mkdir, readFile, realpath, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { androidHostBuildArgs } from './android'
import {
  assertInstalledPackagesAreIsolated,
  createIsolatedCanaryManifest,
  installedPackageRealPaths,
  sha256File,
  type PackedArtifact,
} from '../v3-release-dry-run-lib'

const roots = [
  '@thestralui/button',
  '@thestralui/checkbox',
  '@thestralui/switch',
  '@thestralui/config',
]
const consumer = join(import.meta.dir, 'consumer')
type Archive = Pick<PackedArtifact, 'name' | 'tarball' | 'sha256'>

export async function assertBundleArchives(
  pack: string,
  artifacts: Archive[],
  required: string[]
) {
  const names = artifacts.map((item) => item.name)
  assert(
    names.length && new Set(names).size === names.length,
    'Empty or duplicate packed artifacts'
  )
  for (const name of required) assert(names.includes(name), 'Missing packed root ' + name)
  for (const artifact of artifacts) {
    assert.equal(
      dirname(await realpath(artifact.tarball)),
      await realpath(join(pack, 'artifacts'))
    )
    assert.equal(
      await sha256File(artifact.tarball),
      artifact.sha256,
      artifact.name + ' archive digest mismatch'
    )
  }
}

async function prepare(pack: string) {
  const report = JSON.parse(await readFile(join(pack, 'g1-report.json'), 'utf8'))
  const artifacts: Archive[] = report.artifacts
  await assertBundleArchives(pack, artifacts, roots)
  const dir = join(pack, 'device-consumer')
  await mkdir(dir)
  await cp(consumer, dir, { recursive: true })
  const manifest = createIsolatedCanaryManifest(
    {
      name: 'thestralui-w12-consumer',
      version: '1.0.0',
      main: 'index.js',
      dependencies: { expo: '58.0.14', react: '19.3.0', 'react-native': '0.88.0' },
    },
    artifacts,
    new Set(artifacts.map((item) => item.name))
  )
  await writeFile(join(dir, 'package.json'), JSON.stringify(manifest))
  await mkdir(join(dir, 'release/evidence'), { recursive: true })
  await writeFile(
    join(dir, 'release/evidence/provenance.json'),
    JSON.stringify({ artifacts }, null, 2)
  )
  execFileSync('bun', ['install'], { cwd: dir, stdio: 'inherit' })
  return dir
}

async function smoke(platform: string, device: string, dir: string) {
  const env = { ...process.env, EXPO_NO_TELEMETRY: '1', RCT_METRO_PORT: '8099', CI: '1' }
  const command = (program: string, args: string[], cwd = dir) =>
    execFileSync(program, args, { env, cwd, stdio: 'inherit' })
  const output = (program: string, args: string[]) =>
    execFileSync(program, args, { env, cwd: dir, encoding: 'utf8' }).trim()
  const { artifacts }: { artifacts: Archive[] } = JSON.parse(
    await readFile(join(dir, 'release/evidence/provenance.json'), 'utf8')
  )
  await assertBundleArchives(dirname(dir), artifacts, roots)
  const installed = await installedPackageRealPaths(
    dir,
    artifacts.map((item) => item.name)
  )
  assertInstalledPackagesAreIsolated(dir, installed, process.cwd())
  const maestro = process.env.W12_MAESTRO_BIN
  assert(maestro, 'Missing verified W12_MAESTRO_BIN')
  const simctl = [
    'simctl',
    ...(process.env.SIM_SET ? ['--set', process.env.SIM_SET] : []),
  ]
  if (platform === 'ios') {
    const inventory: {
      devices: Record<string, { udid: string; state: string; name: string }[]>
    } = JSON.parse(output('xcrun', [...simctl, 'list', 'devices', '-j']))
    assert(
      Object.values(inventory.devices)
        .flat()
        .some(
          (item) =>
            item.udid === device &&
            item.state === 'Booted' &&
            item.name.startsWith('thestralui-')
        ),
      'Expected a dedicated booted ThestralUI simulator'
    )
  } else {
    assert.equal(platform, 'android')
    assert.match(device, /^emulator-\d+$/)
    assert.match(
      output('adb', ['-s', device, 'emu', 'avd', 'name']),
      /^thestralui-[^\n]+\r?\nOK$/
    )
  }
  command('bun', ['run', 'expo', 'prebuild', '--platform', platform, '--no-install'])
  if (platform === 'ios') {
    const derived = process.env.DERIVED_DATA || join(dir, 'build')
    command('pod', ['install'], join(dir, 'ios'))
    command('xcodebuild', [
      '-workspace',
      'ios/W12Consumer.xcworkspace',
      '-scheme',
      'W12Consumer',
      '-configuration',
      'Release',
      '-destination',
      'id=' + device,
      '-derivedDataPath',
      derived,
    ])
    command('xcrun', [
      ...simctl,
      'install',
      device,
      join(derived, 'Build/Products/Release-iphonesimulator/W12Consumer.app'),
    ])
  } else {
    command(
      './gradlew',
      [':app:assembleRelease', '--no-daemon', ...androidHostBuildArgs],
      join(dir, 'android')
    )
    command('adb', [
      '-s',
      device,
      'install',
      '-r',
      'android/app/build/outputs/apk/release/app-release.apk',
    ])
  }
  for (const name of ['WarmUp', 'Button', 'Checkbox', 'Switch']) {
    command(maestro, ['--device', device, 'test', join(dir, 'flows', name + '.yaml')])
  }
  console.log('Packed native smoke passed on ' + device)
}

if (import.meta.main) {
  const [action, arg, path] = process.argv.slice(2)
  if (action === 'prepare') console.log(await prepare(resolve(arg)))
  else {
    assert(
      action && arg && path,
      'Usage: packed.ts prepare <pack-dir> | ios|android <device> <consumer-dir>'
    )
    await smoke(action, arg, resolve(path))
  }
}
