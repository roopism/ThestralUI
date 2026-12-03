/**
 * Setup native portal support for ThestralUI.
 *
 * Simply import this module at the top of your app entry point:
 *
 * @example
 * ```tsx
 * import '@thestralui/native/setup-teleport'
 * ```
 *
 * This automatically detects and configures react-native-teleport for portals.
 * Falls back to legacy RN shims if teleport is not installed.
 */

import { getPortal } from './portalState'

function setup(): void {
  const g = globalThis as any
  if (g.__thestralui_native_portal_setup) return
  g.__thestralui_native_portal_setup = true

  // try teleport first (preferred)
  try {
    const teleport = require('react-native-teleport')
    if (teleport?.Portal && teleport?.PortalHost && teleport?.PortalProvider) {
      g.__thestralui_teleport = teleport
      getPortal().set({ enabled: true, type: 'teleport' })
      return
    }
  } catch {
    // react-native-teleport not installed, that's ok
  }
}

// run setup immediately on import
setup()
