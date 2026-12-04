import type { SelectImplProps } from './types'

export const SelectInlineImpl = (
  props: Pick<SelectImplProps, 'children' | 'scope' | 'open' | 'listContentRef'>
) => {
  return <>{props.children}</>
}
