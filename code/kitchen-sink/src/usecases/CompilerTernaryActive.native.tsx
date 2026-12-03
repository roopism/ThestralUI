// @ts-nocheck -- generated compiler fixture
/**
 * Tests the native compiler's conservative bailout for ternaries that mix theme
 * tokens with non-token values. Static compiler coverage owns the lowering
 * decision; Detox verifies that the bailout matches the explicit runtime path.
 */

import { useState } from 'react'
import { Text, YStack } from 'thestralui'
import { Button } from '../components/Button'

function ActiveText({ isActive, label }: { isActive: boolean; label: string }) {
  return (
    <YStack
      testID="opt-color-box"
      backgroundColor={`${isActive ? 'color-11' : 'color-10'}`}
      height={60}
      justifyContent="center"
      alignItems="center"
    >
      <Text
        testID="active-text"
        fontSize="3"
        fontWeight={isActive ? '700' : '400'}
        color={`${isActive ? 'color-11' : 'color-10'}`}
      >
        {label}
      </Text>
    </YStack>
  )
}

function ActiveTextNoOpt({ isActive, label }: { isActive: boolean; label: string }) {
  return (
    <YStack
      disableOptimization
      testID="noopt-color-box"
      backgroundColor={`${isActive ? 'color-11' : 'color-10'}`}
      height={60}
      justifyContent="center"
      alignItems="center"
    >
      <Text
        disableOptimization
        testID="active-text-noopt"
        fontSize="3"
        fontWeight={isActive ? '700' : '400'}
        color={`${isActive ? 'color-11' : 'color-10'}`}
      >
        {label}
      </Text>
    </YStack>
  )
}

export function CompilerTernaryActive() {
  const [isActive, setIsActive] = useState(false)

  return (
    <__ThestralUIStableView1532 testID="compiler-ternary-active-root">
      <__ThestralUIStableText1678 testID="active-state-label">
        Active: {isActive ? 'YES' : 'NO'}
      </__ThestralUIStableText1678>

      <Button size="3" testID="toggle-active" onPress={() => setIsActive((a) => !a)}>
        Toggle Active
      </Button>

      <__ThestralUINativeView
        style={__ThestralUINativeStyle1914._ ?? __ThestralUINativeStyle1914()}
      >
        <__ThestralUIStableText1939>Compiler path:</__ThestralUIStableText1939>
        <ActiveText isActive={isActive} label="Hello World" />
      </__ThestralUINativeView>

      <__ThestralUINativeView
        style={__ThestralUINativeStyle2066._ ?? __ThestralUINativeStyle2066()}
      >
        <__ThestralUIStableText2091>Explicit runtime:</__ThestralUIStableText2091>
        <ActiveTextNoOpt isActive={isActive} label="Hello World" />
      </__ThestralUINativeView>
    </__ThestralUIStableView1532>
  )
}

function __ThestralUINativeStyle1532() {
  return (
    __ThestralUINativeStyle1532._ ??
    (__ThestralUINativeStyle1532._ = {
      flexDirection: 'column',
      flex: 1,
      paddingTop: 16,
      paddingRight: 16,
      paddingBottom: 16,
      paddingLeft: 16,
      gap: 16,
    })
  )
}
__ThestralUINativeStyle1532()
const __ThestralUINativeView = require('react-native').View
const __ThestralUIStableView1532 = require('@thestralui/core')._withStableStyle(
  __ThestralUINativeView,
  (_theme, expressions) => [
    __ThestralUINativeStyle1532._ ?? __ThestralUINativeStyle1532(),
    { backgroundColor: _theme['background']?.get() },
  ],
  true,
  false
)
function __ThestralUINativeStyle1678() {
  return (
    __ThestralUINativeStyle1678._ ?? (__ThestralUINativeStyle1678._ = { fontSize: 14 })
  )
}
__ThestralUINativeStyle1678()
const __ThestralUINativeText = require('react-native').Text
const __ThestralUIStableText1678 = require('@thestralui/core')._withStableStyle(
  __ThestralUINativeText,
  (_theme, expressions) => [
    __ThestralUINativeStyle1678._ ?? __ThestralUINativeStyle1678(),
    { color: _theme['color']?.get() },
  ],
  true,
  false
)
function __ThestralUINativeStyle1914() {
  return (
    __ThestralUINativeStyle1914._ ??
    (__ThestralUINativeStyle1914._ = { flexDirection: 'column', gap: 8 })
  )
}
__ThestralUINativeStyle1914()
function __ThestralUINativeStyle1939() {
  return (
    __ThestralUINativeStyle1939._ ?? (__ThestralUINativeStyle1939._ = { fontSize: 13 })
  )
}
__ThestralUINativeStyle1939()
const __ThestralUIStableText1939 = require('@thestralui/core')._withStableStyle(
  __ThestralUINativeText,
  (_theme, expressions) => [
    __ThestralUINativeStyle1939._ ?? __ThestralUINativeStyle1939(),
    { color: _theme['color']?.get() },
  ],
  true,
  false
)
function __ThestralUINativeStyle2066() {
  return (
    __ThestralUINativeStyle2066._ ??
    (__ThestralUINativeStyle2066._ = { flexDirection: 'column', gap: 8 })
  )
}
__ThestralUINativeStyle2066()
function __ThestralUINativeStyle2091() {
  return (
    __ThestralUINativeStyle2091._ ?? (__ThestralUINativeStyle2091._ = { fontSize: 13 })
  )
}
__ThestralUINativeStyle2091()
const __ThestralUIStableText2091 = require('@thestralui/core')._withStableStyle(
  __ThestralUINativeText,
  (_theme, expressions) => [
    __ThestralUINativeStyle2091._ ?? __ThestralUINativeStyle2091(),
    { color: _theme['color']?.get() },
  ],
  true,
  false
)
