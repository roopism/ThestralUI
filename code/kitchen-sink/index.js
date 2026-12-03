// ensure thestralui config is created before any component imports
require('./src/thestralui.config')

// setup native features - just import, no function calls needed
import '@thestralui/native/setup-expo-ui-menu'
import '@thestralui/native/setup-teleport'
import '@thestralui/native/setup-gesture-handler'
// import '@thestralui/native/setup-safe-area'
import '@thestralui/native/setup-keyboard-controller'
import '@thestralui/native/setup-burnt'

import { registerRootComponent } from 'expo'

const App = require('./src/App').default

registerRootComponent(() => <App />)
