import { vi } from 'vitest'
import { testNativeFontFamilies } from './nativeFontFamilyCases'

vi.hoisted(() => {
  require('react-native').Platform.OS = 'android'
})

testNativeFontFamilies('sans-serif')
