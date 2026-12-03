import type { ThestralUIProviderProps } from 'thestralui'
import { ThestralUIProvider } from 'thestralui'
import { config as defaultConfig } from './config'

export function Provider({
  children,
  config = defaultConfig,
  defaultTheme = 'light',
  ...rest
}: Partial<ThestralUIProviderProps> & { config?: any }) {
  return (
    <ThestralUIProvider config={config} defaultTheme={defaultTheme} {...rest}>
      {children}
    </ThestralUIProvider>
  )
}
