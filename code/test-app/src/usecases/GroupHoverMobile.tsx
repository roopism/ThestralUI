import { Star } from '@thestralui/local-icons'
import { styled, Text, XStack } from 'thestralui'

const parentColor = 'color group-hover/testy:red'
const TouchLabel = styled(Text, { color: parentColor })
const TouchIcon = styled(Star, { color: parentColor })
const TouchTarget = styled(XStack, { group: 'testy', items: 'center', padding: '4' })

export function GroupHoverMobile() {
  return (
    <TouchTarget id="group-hover-container" gap="2">
      <TouchLabel id="group-hover-text">Touch target</TouchLabel>
      <TouchIcon id="group-hover-icon" size={24} />
    </TouchTarget>
  )
}
