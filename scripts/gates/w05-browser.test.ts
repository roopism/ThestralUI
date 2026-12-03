import { expect, test } from 'bun:test'
import { appendFile, mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { proveGateRejection, runFixtureGate } from './self-test'

test('the browser gate rejects unreadable glyphs, a defeated consumer override and an unrelated stylesheet', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'thestralui-w05-render-canary-'))
  const controls = join(dir, 'controls/.thestralui/rules/controls.html')
  const standalone = join(dir, 'standalone/index.html')
  try {
    for (const sub of ['scripts/gates', 'controls/.thestralui/rules', 'standalone']) {
      await mkdir(join(dir, sub), { recursive: true })
    }
    await writeFile(
      join(dir, 'standalone/thestralui-zero.css'),
      '.my-btn { display:flex; --background:#abcdef; background:var(--background) }'
    )
    await writeFile(
      standalone,
      `<link rel="stylesheet" href="/thestralui-zero.css">
      <button class="my-btn">Publish</button>`
    )
    await writeFile(
      controls,
      `<style>@layer thestralui { .my-btn { display:inline-block } } :focus-visible { outline:2px solid Highlight }</style>
      <button id="Button" class="my-btn">Publish</button><button id="disabled" disabled>Disabled</button>
      <button id="busy" aria-busy="true"><span role="progressbar"><svg width="20" height="20">
        <circle cx="10" cy="10" r="6" fill="CanvasText" /></svg></span></button>
      <input id="Input" value="Preference">
      <label for="Checkbox">Checkbox</label><button id="Checkbox" role="checkbox"></button>
      <label for="Switch">Switch</label><button id="Switch" role="switch"></button>
      <label for="RadioGroup">Radio</label><button id="RadioGroup" role="radio"></button>
      <button role="combobox">Selection</button><button role="tab">Account</button>
      <label for="Slider">Volume</label><button id="Slider" role="slider"></button>`
    )
    // Exercise the production checks and the W00 exit status with immutable temporary page inputs.
    const gate = JSON.stringify(join(import.meta.dir, 'w05-browser.gate.ts'))
    await writeFile(
      join(dir, 'scripts/gates/w05-browser.gate.ts'),
      `
      import { inspectBrowserPages } from ${gate}
      import { resolve } from 'node:path'
      export default { name: 'w05-browser', description: 'temporary browser pages',
        async run() { return { violations: await inspectBrowserPages(resolve('standalone'), resolve('controls'), resolve('controls')), notes: [] } } }
    `
    )
    const clean = runFixtureGate(dir, ['w05-browser'])
    expect(clean.status, clean.output).toBe(0)
    await appendFile(
      controls,
      `<style>
      #Button { background: black !important }
      #Input { forced-color-adjust:none; color:#808080; background:#818181 }
    </style>`
    )
    await appendFile(
      standalone,
      '<style>@layer ui { @media screen { [data-select-viewport] { padding:1px } } }</style>'
    )
    const failed = runFixtureGate(dir, ['w05-browser'])
    expect(failed.status, failed.output).toBe(1)
    proveGateRejection('w05-browser', clean, failed, /\[T-12-contrast\]/)
    for (const rule of ['T-12-contrast', 'T-45-app-override', 'T-47-family']) {
      expect(failed.output).toContain('[' + rule + ']')
    }
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
}, 120_000)
