import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

export function apkIdentity(path: string): {
  apkSha256: string
  entryManifestSha256: string
} {
  return JSON.parse(
    execFileSync('python3', [join(import.meta.dir, 'apk-identity.py'), path], {
      encoding: 'utf8',
    })
  )
}

export const perf = 'code/kitchen-sink/perf'
export const budgetPath = perf + '/low-end-budget.json'
export function probeBlobs(root: string) {
  const paths = [
    'FrameActivity.kt',
    'FrameFixture.tsx',
    'entry.js',
    'low-end-profile.json',
  ].map((p) => perf + '/' + p)
  for (const f of [
    'frames.ts',
    'android.ts',
    'build.ts',
    'device.ts',
    'admission.ts',
    'measure.ts',
    'evidence.ts',
    'identity.ts',
    'apk-identity.py',
  ])
    paths.push('scripts/native-timing/' + f)
  return Object.fromEntries(
    paths.map((path) => {
      const bytes = readFileSync(join(root, path))
      return [
        path,
        createHash('sha1')
          .update('blob ' + bytes.length + '\0')
          .update(bytes)
          .digest('hex'),
      ]
    })
  )
}
