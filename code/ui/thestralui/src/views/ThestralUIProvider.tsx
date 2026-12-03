import type { ThestralUIProviderProps } from '@thestralui/core'
import { ThestralUIProvider as OGProvider } from '@thestralui/core'
import { PortalProvider } from '@thestralui/portal'
import { ZIndexStackContext } from '@thestralui/z-index-stack'

export const ThestralUIProvider = ({ children, ...props }: ThestralUIProviderProps) => {
  return (
    <OGProvider {...props}>
      <ZIndexStackContext.Provider value={1}>
        <PortalProvider shouldAddRootHost>{children}</PortalProvider>
      </ZIndexStackContext.Provider>
    </OGProvider>
  )
}
