import { chromium } from '@playwright/test'

export function launchChromium() {
  // Seatbelt denies Chromium's Mach rendezvous port for renderer subprocesses.
  const args =
    process.platform === 'darwin' && process.env.CODEX_SANDBOX === 'seatbelt'
      ? ['--single-process', '--in-process-gpu']
      : []
  return chromium.launch({ headless: true, args })
}
