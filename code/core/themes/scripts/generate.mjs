import { execFileSync } from 'node:child_process'
import { copyFile, mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

const dir = resolve(import.meta.dirname, '..')
const root = resolve(dir, '../../..')
const destination = join(dir, 'src/generated.ts')
const temp = await mkdtemp(join(tmpdir(), 'thestralui-themes-'))
try {
  const generated = join(temp, 'theme-output.ts')
  execFileSync(
    'node',
    [
      join(root, 'code/core/cli/dist/index.cjs'),
      'generate-themes',
      join(dir, 'src/themes.generate.ts'),
      generated,
    ],
    { cwd: temp }
  )
  execFileSync(join(root, 'node_modules/.bin/oxfmt'), [
    '-c',
    join(root, '.oxfmtrc.jsonc'),
    generated,
  ])
  if (process.argv.includes('--check')) {
    if (!(await readFile(generated)).equals(await readFile(destination))) {
      throw Error('src/generated.ts is stale. Run bun run generate in code/core/themes.')
    }
  } else {
    await copyFile(generated, destination)
  }
} finally {
  await rm(temp, { recursive: true, force: true })
}
