import type { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs'
import type { Theme } from '@react-navigation/native'
import type { NativeStackNavigationOptions } from '@react-navigation/native-stack'
import {
  getNativeStackScreenOptions,
  getTabScreenOptions,
  type useNativeNavigationTheme,
} from '../src'

declare const navigation: ReturnType<typeof useNativeNavigationTheme>
const theme: Theme = navigation.theme

navigation.nativeStackScreenOptions satisfies NativeStackNavigationOptions
navigation.tabScreenOptions satisfies BottomTabNavigationOptions
getNativeStackScreenOptions(theme) satisfies NativeStackNavigationOptions
getTabScreenOptions(theme) satisfies BottomTabNavigationOptions
