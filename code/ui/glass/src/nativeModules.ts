import type { ComponentType } from 'react'

type NativeView = ComponentType<any>

export type GlassNativeModules = {
  GlassView?: NativeView
  GlassContainer?: NativeView
  BlurView?: NativeView
}

// Expo registers its native modules here. Checking first keeps a JS-only install
// (no native build, older Expo Go) from rendering an unimplemented view.
const hasNative = (name: string) => !!(globalThis as any).expo?.modules?.[name]

// Both optional peers load inside try: Expo's and React Native's Metro configs set
// allowOptionalDependencies, so a missing package becomes a throw caught here.
export function loadGlassModules(): GlassNativeModules {
  const modules: GlassNativeModules = {}
  try {
    if (hasNative('ExpoGlassEffect')) {
      const glass = require('expo-glass-effect')
      // false below iOS 26, on Android, and when the app opts out of Liquid Glass
      if (glass.isLiquidGlassAvailable() && glass.isGlassEffectAPIAvailable?.() !== false) {
        modules.GlassView = glass.GlassView
        modules.GlassContainer = glass.GlassContainer
      }
    }
  } catch {}
  try {
    if (hasNative('ExpoBlur')) modules.BlurView = require('expo-blur').BlurView
  } catch {}
  return modules
}
