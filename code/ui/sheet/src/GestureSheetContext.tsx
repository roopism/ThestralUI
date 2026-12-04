import { createContext, type RefObject } from 'react'

// The scroll view pairs its native scroll gesture with the enclosing Sheet's pan.
export const SheetPanGestureRefContext = createContext<RefObject<any> | null>(null)
