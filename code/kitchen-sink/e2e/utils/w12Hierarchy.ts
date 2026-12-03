import { execFileSync } from 'node:child_process'
import { device } from 'detox'
import { androidHierarchy, iosHierarchy } from '../../scenarios/hierarchy'
import { runAdb } from './detox'

export function readDeviceHierarchy() {
  if (device.getPlatform() === 'android')
    return androidHierarchy(runAdb('exec-out', 'uiautomator', 'dump', '/dev/tty'))
  return iosHierarchy(
    execFileSync(
      process.env.W12_MAESTRO_BIN || 'maestro',
      ['--device', device.id, 'hierarchy', '--no-ansi'],
      { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 }
    )
  )
}
