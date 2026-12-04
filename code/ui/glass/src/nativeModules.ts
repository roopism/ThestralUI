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

// Metro recognizes an optional require when its nearest block is the try body.
export function loadGlassModules(): GlassNativeModules {
  const modules: GlassNativeModules = {}
  try {
    const glass = hasNative('ExpoGlassEffect') && require('expo-glass-effect')
    if (
      glass &&
      glass.isLiquidGlassAvailable() &&
      glass.isGlassEffectAPIAvailable?.() !== false
    ) {
      modules.GlassView = glass.GlassView
      modules.GlassContainer = glass.GlassContainer
    }
  } catch {
    // An unavailable Liquid Glass module falls back to blur.
  }
  try {
    const blur = hasNative('ExpoBlur') && require('expo-blur')
    if (blur) modules.BlurView = blur.BlurView
  } catch {
    // An unavailable blur module falls back to the solid surface.
  }
  return modules
}
