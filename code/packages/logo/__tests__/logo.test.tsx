import { expect, test } from 'bun:test'
import { YStack } from '@thestralui/stacks'
import { LogoIcon } from '../src/LogoIcon'
import { ThestralUIIconSvg } from '../src/ThestralUILogoSvg'

test('the public icon renders the same stack and sized SVG', () => {
  const icon = LogoIcon({ downscale: 3, color: 'red' })
  expect(icon.type).toBe(YStack)
  expect(icon.props.render).toBe('span')
  expect(icon.props.children.type).toBe(ThestralUIIconSvg)
  expect(icon.props.children.props).toMatchObject({
    width: 450 / 8 / 3,
    height: 420 / 8 / 3,
    color: 'red',
  })
})
