import { accessibilityTextScale } from './accessibilityTextScale'

export const initialLargeText = () => false

export function observeLargeText(publish: (large: boolean) => void) {
  const root = document.documentElement
  const update = () => {
    const style = getComputedStyle(root)
    const zoom = (parseFloat(style.zoom) || 1) / (style.zoom?.endsWith('%') ? 100 : 1)
    const large = (parseFloat(style.fontSize) || 16) * zoom > 16 * accessibilityTextScale
    root.toggleAttribute('data-ax-reflow', large)
    publish(large)
  }

  // The rem probe also catches stylesheet and font preference changes while
  // the viewport and root element keep the same width.
  const probe = document.createElement('span')
  probe.style.cssText = 'position:fixed;visibility:hidden;width:1rem;height:0'
  document.body.append(probe)
  const sizes = window.ResizeObserver && new ResizeObserver(update)
  sizes?.observe(probe)
  sizes?.observe(root)
  const attributes = new MutationObserver(update)
  attributes.observe(root, { attributes: true, attributeFilter: ['class', 'style'] })
  // Read after the mounting commit has installed the app stylesheets.
  queueMicrotask(() => probe.isConnected && update())
  return () => {
    sizes?.disconnect()
    attributes.disconnect()
    probe.remove()
    root.removeAttribute('data-ax-reflow')
  }
}
