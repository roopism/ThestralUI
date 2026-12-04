import { Alert, type AlertProps } from '@thestralui/alert'
import { defaultConfig } from '@thestralui/config/v6'
import { createThestralUI, ThestralUIProvider } from '@thestralui/core'
import TestRenderer, { act } from 'react-test-renderer'
import { expect, test } from 'vitest'

const config = createThestralUI(defaultConfig)

test('updates the Android live region when a status becomes urgent', async () => {
  const screen = (props: AlertProps) => (
    <ThestralUIProvider config={config} defaultTheme="dark">
      <Alert {...props} />
    </ThestralUIProvider>
  )
  let tree!: TestRenderer.ReactTestRenderer
  await act(async () => {
    tree = TestRenderer.create(screen({ description: 'Uploading' }))
  })
  try {
    const message = () =>
      tree.root.find(
        (node) => typeof node.type === 'string' && node.props.accessible === true
      )
    const region = message()
    expect(region.props).toMatchObject({
      accessibilityLabel: 'Uploading',
      accessibilityRole: 'text',
      accessibilityLiveRegion: 'polite',
      role: 'status',
    })
    await act(async () =>
      tree.update(screen({ variant: 'warning', title: 'Upload paused' }))
    )
    expect(message()).toBe(region)
    expect(region.props).toMatchObject({
      accessibilityLabel: 'Upload paused',
      accessibilityRole: 'alert',
      accessibilityLiveRegion: 'assertive',
      role: 'alert',
    })
  } finally {
    await act(async () => tree.unmount())
  }
})
