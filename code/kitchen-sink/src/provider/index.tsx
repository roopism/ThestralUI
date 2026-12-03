import type { ThestralUIProviderProps } from 'thestralui'
import { ThestralUIProvider } from 'thestralui'

import config from '../thestralui.config'
import { useInsets } from './useInsets'

export function Provider({
  children,
  ...rest
}: Omit<Partial<ThestralUIProviderProps>, 'config'>) {
  const insets = useInsets()

  return (
    <ThestralUIProvider config={config} defaultTheme="light" insets={insets} {...rest}>
      {children}
    </ThestralUIProvider>
  )
}
