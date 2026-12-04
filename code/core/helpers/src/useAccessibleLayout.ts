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
      const scale = (parseFloat(style.fontSize) / 16) * (parseFloat(style.zoom) || 1)
      if ((scale > accessibilityTextScale) === enlarged) return
      enlarged = !enlarged
      listeners.forEach((notify) => notify())
    }

    // One rem-sized probe also detects font preferences and stylesheet changes
    // that leave the viewport and root element the same size.
    const probe = document.createElement('span')
    probe.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;width:1rem;height:0'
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
