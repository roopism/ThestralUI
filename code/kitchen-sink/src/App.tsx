import '@thestralui/core/reset.css'
import './thestralui.config'

import * as Demos from '@thestralui/demos'
import React from 'react'
import { Separator, Theme, XStack, YStack } from 'thestralui'
import { Provider } from './provider'
import { Sandbox } from './Sandbox'
import { useCases as TestCases } from './usecases/index.web'

if (typeof require !== 'undefined') {
  globalThis['React'] = require('react') // webpack
}

export default function App() {
  const kitchenSink = new URLSearchParams(window.location.search).get('kitchen')
  const demoComponentName = new URLSearchParams(window.location.search).get('demo')
  const useCaseComponentName = new URLSearchParams(window.location.search).get('test')

  const Component = kitchenSink
    ? // solito breaking
      () => null //require('../kitchen-sink/src/features/home/screen').HomeScreen
    : demoComponentName
      ? Demos[
          demoComponentName.endsWith('Demo')
            ? demoComponentName
            : `${demoComponentName}Demo`
        ]
      : useCaseComponentName
        ? TestCases[useCaseComponentName]
        : Sandbox

  return (
    <SandboxFrame centered={!!demoComponentName} demoName={demoComponentName}>
      <Component />
    </SandboxFrame>
  )
}

const SandboxFrame = (props: {
  children: any
  centered?: boolean
  demoName?: string | null
}) => {
  const params = new URLSearchParams(window.location.search)
  const [theme, setTheme] = React.useState(
    params.get('theme') === 'dark' ? 'dark' : 'light'
  )
  const [screenshot] = React.useState(params.has('screenshot'))
  const showThemeSwitch = !screenshot
  const splitView = params.has('splitView')
  const centered = props.centered ?? params.has('centered')

  return (
    <Provider defaultTheme={theme as any}>
      {/* the Inter stylesheet is linked in index.html. this empty element keeps the
          slot it used to occupy, so the sandbox's DOM shape (and the nth-child
          selectors in the W10 browser-accessibility baseline) stays the same */}
      <style />

      {screenshot && (
        <style
          type="text/css"
          dangerouslySetInnerHTML={{
            __html: `
            html, body, #root { background-color: transparent !important; }
          `,
          }}
        />
      )}

      <style
        type="text/css"
        dangerouslySetInnerHTML={{
          __html: `
            html, body, #root { height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; }
          `,
        }}
      />

      <Theme name={screenshot ? 'blue' : undefined}>
        <XStack width="100%" height="100%" position="absolute" inset={0}>
          <YStack
            data-kitchen-sink-case={params.get('demo') ?? params.get('test')}
            data-demo={props.demoName ?? undefined}
            {...(centered && {
              items: 'center',
              justify: 'center',
            })}
            flex={1}
            height="100%"
          >
            {props.children}
          </YStack>

          {splitView ? (
            <>
              <Separator vertical />
              <Theme name="dark">
                <YStack
                  flex={1}
                  {...(centered && {
                    items: 'center',
                    justify: 'center',
                    height: '100%',
                  })}
                  bg={`${screenshot ? 'transparent' : 'background'}`}
                >
                  {props.children}
                </YStack>
              </Theme>
            </>
          ) : null}
        </XStack>
      </Theme>
      {showThemeSwitch && (
        <button
          type="button"
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          style={{
            position: 'fixed',
            bottom: 30,
            left: 20,
            fontSize: 30,
            background: 'transparent',
            border: 0,
          }}
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        >
          🌗
        </button>
      )}
    </Provider>
  )
}
