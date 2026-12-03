import React, { useState } from 'react'
import { registerRootComponent } from 'expo'
import { Text, View } from 'react-native'
import { createThestralUI, ThestralUIProvider } from '@thestralui/core'
import { defaultConfig } from '@thestralui/config/v6'
import { Button } from '@thestralui/button'
import { Checkbox } from '@thestralui/checkbox'
import { Switch } from '@thestralui/switch'

const config = createThestralUI(defaultConfig)
function Consumer() {
  const [saved, setSaved] = useState(false)
  const [checked, setChecked] = useState(false)
  const [enabled, setEnabled] = useState(false)
  return (
    <ThestralUIProvider config={config} defaultTheme="light">
      <View style={{ flex: 1, padding: 32, justifyContent: 'center', gap: 16 }}>
        <Text>Packed native consumer</Text>
        <Button testID="packed-save" onPress={() => setSaved(true)}>
          Save
        </Button>
        <Checkbox
          testID="packed-check"
          accessibilityLabel="Select item"
          checked={checked}
          onCheckedChange={setChecked}
        />
        <Switch
          testID="packed-switch"
          accessibilityLabel="Enable alerts"
          checked={enabled}
          onCheckedChange={setEnabled}
        >
          <Switch.Thumb />
        </Switch>
        <Text>{saved ? 'Saved' : 'Draft'}</Text>
        <Text>{checked ? 'Item selected' : 'Item clear'}</Text>
        <Text>{enabled ? 'Alerts enabled' : 'Alerts disabled'}</Text>
      </View>
    </ThestralUIProvider>
  )
}
registerRootComponent(Consumer)
