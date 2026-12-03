import React from 'react'
import type { ThemeName } from '@thestralui/web'

type ChangeHandler = (next: TintFamily) => void

const listeners = new Set<ChangeHandler>()

// T A M A G U I
// Maps to logo letters - index 3 (A) is the "none" theme position
const familiesValues = {
  thestralui: [
    'yellow',
    'yellow',
    'yellow',
    'gray',
    'red',
    'green',
    'blue',
  ] as ThemeName[],
  xmas: ['red', 'green', 'red', 'green', 'red', 'green', 'red'] as ThemeName[],
  easter: [
    'yellow',
    'yellow',
    'yellow',
    'yellow',
    'yellow',
    'yellow',
    'yellow',
  ] as ThemeName[],
  halloween: [
    'yellow',
    'gray',
    'yellow',
    'gray',
    'yellow',
    'gray',
    'yellow',
  ] as ThemeName[],
  valentine: ['red', 'red', 'red', 'red', 'red', 'red', 'red'] as ThemeName[],
  lunar: ['yellow', 'red', 'red', 'red', 'red', 'red', 'yellow'] as ThemeName[],
  stpatricks: [
    'green',
    'yellow',
    'green',
    'yellow',
    'green',
    'yellow',
    'green',
  ] as ThemeName[],
}

type Family = keyof typeof familiesValues

const DEFAULT_FAMILY: Family = 'thestralui'

const familiesNames = Object.keys(familiesValues) as any as Family[]

type Families = { [key in Family]: ThemeName[] }
const families = familiesValues as Families

export type TintFamily = keyof typeof families

let fam: TintFamily = DEFAULT_FAMILY

export function getTints(): {
  name: string
  tints: ThemeName[]
  families: Families
} {
  return {
    name: fam || DEFAULT_FAMILY,
    tints: families[fam] || families.thestralui,
    families,
  }
}

export function useTints(): {
  name: string
  tints: ThemeName[]
  families: Families
} {
  const [val, setVal] = React.useState(getTints())

  React.useEffect(() => {
    return onTintFamilyChange(() => {
      React.startTransition(() => {
        setVal(getTints())
      })
    })
  }, [])

  return val
}

export function setTintFamily(next: TintFamily): void {
  if (!families[next]) throw `impossible`
  fam = next

  // update DOM class for CSS-based styling (e.g., rainbow gradients)
  if (typeof document !== 'undefined') {
    const root = document.documentElement.classList
    // remove all season classes
    familiesNames.forEach((s) => {
      if (s !== 'thestralui') {
        root.remove(`${s}-season`)
      }
    })
    // add the new one if not thestralui
    if (next !== 'thestralui') {
      root.add(`${next}-season`)
    }
  }

  React.startTransition(() => {
    listeners.forEach((l) => l(next))
  })
}

export const setNextTintFamily = (): void => {
  setTintFamily(familiesNames[(familiesNames.indexOf(fam) + 1) % familiesNames.length])
}

export const onTintFamilyChange = (cb: ChangeHandler) => {
  listeners.add(cb)
  return (): void => {
    listeners.delete(cb)
  }
}
