'use client'

import { useSyncExternalStore } from 'react'
import { accessibilityTextScale } from './accessibilityTextScale'

const listeners = new Set<() => void>()
let enlarged = false
let disconnect: (() => void) | undefined

function subscribe(listener: () => void) {
  listeners.add(listener)
  if (!disconnect) {
    const root = document.documentElement
    const update = () => {
      const style = getComputedStyle(root)
      const zoom = (parseFloat(style.zoom) || 1) / (style.zoom?.endsWith('%') ? 100 : 1)
      const scale = ((parseFloat(style.fontSize) || 16) / 16) * zoom
      const next = scale > accessibilityTextScale
      if (next === enlarged) return
      enlarged = next
      listeners.forEach((notify) => notify())
    }

    // One rem-sized probe also detects font preferences and stylesheet changes
    // that leave the viewport and root element the same size.
    const probe = document.createElement('span')
    probe.style.cssText =
      'position:fixed;inset:0 auto auto 0;visibility:hidden;pointer-events:none;width:1rem;height:0'
    document.body.appendChild(probe)
    const sizes = typeof ResizeObserver === 'function' ? new ResizeObserver(update) : null
    sizes?.observe(probe)
    sizes?.observe(root)
    const attributes = new MutationObserver(update)
    attributes.observe(root, { attributes: true, attributeFilter: ['class', 'style'] })
    update()
    disconnect = () => {
      sizes?.disconnect()
      attributes.disconnect()
      probe.remove()
      enlarged = false
    }
  }
  return () => {
    listeners.delete(listener)
    if (!listeners.size) {
      disconnect?.()
      disconnect = undefined
    }
  }
}

const snapshot = () => enlarged
const serverSnapshot = () => false

export function useAccessibleLayout(): boolean {
  return useSyncExternalStore(subscribe, snapshot, serverSnapshot)
}
