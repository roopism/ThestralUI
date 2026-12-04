import { RuleTester } from 'eslint'
import { describe, it } from 'vitest'
import plugin, { configs, rules } from '../src/index'

RuleTester.describe = describe
RuleTester.it = it
const tester = new RuleTester({
  languageOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
})

tester.run('no-foreign-ui', rules['no-foreign-ui'], {
  valid: [
    `import { YStack, Text } from 'thestralui'`,
    `import { FlatList, Platform, StyleSheet } from 'react-native'`,
    { code: `import { View } from 'react-native'`, options: [{ allow: ['View'] }] },
    { code: `import { Button } from '@mui/material'`, options: [{ allow: ['@mui'] }] },
    `import helpers from 'my-mui-helpers'`,
  ],
  invalid: [
    {
      code: `import { View, Text as RNText, Platform } from 'react-native'`,
      errors: [{ messageId: 'rawPrimitive' }, { messageId: 'rawPrimitive' }],
    },
    {
      code: `import { Button } from '@mui/material'`,
      errors: [{ messageId: 'foreignLibrary' }],
    },
    {
      code: `import styled from 'styled-components'`,
      errors: [{ messageId: 'foreignLibrary' }],
    },
    {
      code: `import { Box } from 'legacy-kit/box'`,
      options: [{ packages: ['legacy-kit'] }],
      errors: [{ messageId: 'foreignLibrary' }],
    },
  ],
})

tester.run('no-host-elements', rules['no-host-elements'], {
  valid: [
    `const a = <YStack><Text>hi</Text></YStack>`,
    `const a = <Theme.Provider />`,
    {
      code: `const a = <svg><path d="M0" /></svg>`,
      options: [{ allow: ['svg', 'path'] }],
    },
  ],
  invalid: [
    {
      code: `const a = <div><button>Go</button></div>`,
      errors: [{ messageId: 'hostElement' }, { messageId: 'hostElement' }],
    },
  ],
})

const ui = `import { Button, YStack } from 'thestralui'; import * as T from '@thestralui/ui';`
tester.run('no-style-overrides', rules['no-style-overrides'], {
  valid: [
    `${ui} const a = <YStack p="4" gap="6" bg="blue" />`,
    `${ui} const a = <Button size="lg">Save</Button>`,
    `import { Local } from './local'; const a = <Local style={{ padding: 3 }} className="x" />`,
    `${ui} const a = <YStack width="100%" />`,
  ],
  invalid: [
    {
      code: `${ui} const a = <Button style={{ padding: 3 }} className="x" />`,
      errors: [{ messageId: 'escapeHatch' }, { messageId: 'escapeHatch' }],
    },
    {
      code: `${ui} const a = <YStack p={13} marginTop="12px" />`,
      errors: [{ messageId: 'rawSpacing' }, { messageId: 'rawSpacing' }],
    },
    {
      code: `${ui} const a = <T.Card style={{}} />`,
      errors: [{ messageId: 'escapeHatch' }],
    },
  ],
})

tester.run('require-icon-button-label', rules['require-icon-button-label'], {
  valid: [
    `${ui} const a = <Button icon={Pin} aria-label="Pin" />`,
    `${ui} const a = <Button icon={Pin}><Text>Pin</Text></Button>`,
    `${ui} const a = <Button icon={Pin} aria-labelledby={labelId} />`,
    `${ui} const a = <Button icon={Pin} {...labels} />`,
    `${ui} const a = <Button icon={Pin} id="externally-labelled" />`,
    `${ui} function render(Button) { return <Button icon={Pin} /> }`,
    `import { Button } from './local'; const a = <Button icon={Pin} />`,
  ],
  invalid: [
    {
      code: `import { Button as Action } from '@thestralui/button'; const a = <Action icon={Pin} />`,
      errors: [{ messageId: 'missingLabel' }],
    },
    {
      code: `${ui} const a = <T.Button aria-label=" " iconAfter={Pin}>{/* icon */}</T.Button>`,
      errors: [{ messageId: 'missingLabel' }],
    },
  ],
})

tester.run('strict-tokens', rules['strict-tokens'], {
  valid: [
    `createThestralUI({ ...config, settings: { allowedStyleValues: 'strict' } })`,
    `createThestralUI(config)`,
  ],
  invalid: [
    {
      code: `createThestralUI({ ...config })`,
      errors: [{ messageId: 'notStrict' }],
    },
    {
      code: `createThestralUI({ settings: { allowedStyleValues: 'somewhat-strict' } })`,
      errors: [{ messageId: 'notStrict' }],
    },
  ],
})

describe('configs.app', () => {
  it('turns every guard rule on as an error', () => {
    const app = configs.app
    for (const name of [
      'no-foreign-ui',
      'no-host-elements',
      'no-style-overrides',
      'require-icon-button-label',
      'strict-tokens',
    ])
      if (app.rules[`thestralui/${name}`] !== 'error') throw Error(name + ' is not on')
    if (app.plugins.thestralui !== plugin)
      throw Error('preset does not register the plugin')
  })
})
