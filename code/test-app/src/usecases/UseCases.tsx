import React from 'react'
import '@thestralui/polyfill-dev'

import {
  Button,
  H1,
  SizableText,
  Square,
  ThestralUIProvider,
  Theme,
  YStack,
  getMedia,
  styled,
  useThemeName,
} from 'thestralui'

import config from '../thestralui.config'

if (typeof require !== 'undefined') {
  globalThis['React'] = require('react')
}

export function UseCases() {
  const [theme, setTheme] = React.useState('blue')

  const memoized = React.useMemo(() => <Square size={100} bg="background" />, [])

  return (
    <Theme name={theme as any}>
      <YStack>
        <Button
          onPress={() => {
            setTheme((prev) => {
              return prev === 'blue' ? 'red' : 'blue'
            })
          }}
        >
          Change ({theme})
        </Button>

        {memoized}
      </YStack>
    </Theme>
  )
}

const CustomButtonFrame = styled(Button.Frame, {
  variants: {
    backgrounded: {
      true: {
        // not intellisensing...
        backgroundColor: 'background',
      },
    },
  } as const,

  defaultVariants: {
    // <---- none of these are applied as default variants
    // big: true,
    // primary: true,
  },
})
function AnimationChangeTest() {
  const [transition, setTransition] = React.useState<'lazy' | 'quick'>('lazy')
  return (
    <>
      <Square transition={transition} borderColor="red" scale="hover:2" size={100} />
      <Button onPress={() => setTransition(transition === 'lazy' ? 'quick' : 'lazy')}>
        {transition}
      </Button>
    </>
  )
}

export const StyledSizableText = styled(SizableText, {
  displayName: 'TextSizableText',
  variants: {
    muted: {
      true: {
        color: 'red',
      },
    },
  } as const,
})

export const Sandbox = () => {
  // const scheme = useColorScheme()
  const [theme, setTheme] = React.useState('light')

  const [x, setX] = React.useState(0)

  return (
    <ThestralUIProvider config={config} defaultTheme={theme}>
      <link href="/fonts/inter.css" rel="stylesheet" />

      <button
        style={{
          position: 'absolute',
          top: 30,
          left: 20,
        }}
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      >
        Scheme
      </button>

      <style
        type="text/css"
        dangerouslySetInnerHTML={{
          __html: `html, body { overflow: hidden; height: 100vh; width: 100vw; }`,
        }}
      />

      <div style={{ overflow: 'scroll', maxHeight: '100vh' }}>
        <div
          style={{
            // test scrolling
            pointerEvents: 'auto',
            display: 'flex',
            flexDirection: 'column',
            background: 'var(--background)',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '120vh',
            overflow: 'hidden',
          }}
        >
          <YStack render="header" data-hello="world">
            <StyledSizableText>ok</StyledSizableText>
          </YStack>

          <Button
            onPress={async () => {
              await import('./SecondPage')
            }}
          >
            Load Second Page
          </Button>

          {/* <CustomButtonFrame >
             <Paragraph>hihi</Paragraph>
            </CustomButtonFrame> */}

          {/* <TestFontTokensInVariants type="H1" size="5">
            Hello world
            </TestFontTokensInVariants> */}
        </div>
      </div>
    </ThestralUIProvider>
  )
}

function PerformanceTest() {
  const [t, setT] = React.useState('pink' as any)
  return (
    <YStack theme={t}>
      <Square onPress={() => setT('blue')} size={100} bg="color-10" />
    </YStack>
  )
}

function UseThemeNameTest() {
  const [name, setname] = React.useState('blue')

  return (
    <Theme name={name as any}>
      <Button onPress={() => setname('red')}>Change</Button>
      <Square accessibilityElementsHidden bg="background" />
      <UseThemeNameChildTest />
    </Theme>
  )
}

function UseThemeNameChildTest() {
  const name = useThemeName()

  return <H1>{name}</H1>
}
