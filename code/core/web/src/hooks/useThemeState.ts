import { supportsDynamicColorIOS, useIsomorphicLayoutEffect } from '@thestralui/constants'
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useReducer,
  useRef,
  type MutableRefObject,
} from 'react'
import { getThemeScheme as getScheme } from '@thestralui/helpers'
import { getConfig, getSetting } from '../config'
import { MISSING_THEME_MESSAGE } from '../constants/constants'
import type { ThemeParsed, ThemeState, UseThemeWithStateProps } from '../types'
import type { ThemeUpdateState } from '../helpers/themeUpdateState'
import { getAuthoredThemeScheme } from '../helpers/themes'
import {
  updateNativeStyleScope,
  removeNativeStyleScope,
} from '../helpers/nativeStyleEngine'

const isProd = process.env.NODE_ENV === 'production'

type ID = string

export const ThemeStateContext = createContext<ID | ThemeState>('')

const allListeners = new Map<ID, (forced?: boolean) => void>()
const listenersByParent: Record<ID, Set<ID>> = {}

const states: Map<ID, ThemeState | undefined> = new Map()

export const forceUpdateThemes = () => {
  themeNameCache.clear()
  allListeners.forEach((notify) => notify(true))
}

export const getThemeState = (id: ID) => states.get(id)

const themeUpdateLayers = new Map<ID, ThemeUpdateState>()
const themeProviderParents = new Map<
  ID,
  { parentId: ID; keys: MutableRefObject<Set<string> | null> }
>()

export const getThemeUpdateLayer = (id: ID) => themeUpdateLayers.get(id)
export const getThemeProviderParent = (id: ID) => themeProviderParents.get(id)?.parentId

// the provider chain owns this hook identity from render through cleanup,
// including effect replays. resolved theme states can be shared with a parent
// and cannot identify a scope.
export const getThemeProviderScope = (id: ID) => themeProviderParents.get(id)?.keys

export const getThemeProviderChainSizes = () => ({
  layers: themeUpdateLayers.size,
  parents: themeProviderParents.size,
})

const registerThemeProviderChain = (
  id: ID,
  parentId: ID,
  props: UseThemeWithStateProps,
  keys: MutableRefObject<Set<string> | null>
) => {
  const scope = themeProviderParents.get(id)
  if (scope) scope.parentId = parentId
  else themeProviderParents.set(id, { parentId, keys })
  if (props._themeUpdate) {
    themeUpdateLayers.set(id, props._themeUpdate)
  } else {
    themeUpdateLayers.delete(id)
  }
}

const themeNameCache = new Map<string, string | null>()

let themes: Record<string, ThemeParsed> | null = null

let rootThemeState: ThemeState | null = null
export const getRootThemeState = () => rootThemeState

const getThemeBaseName = (name: string) => name.replace(/^(light|dark)_/, '')

const incReducer = (c: number): number => c + 1

export const useThemeState = (
  props: UseThemeWithStateProps,
  isRoot = false,
  keys: MutableRefObject<Set<string> | null>,
  schemeKeys?: MutableRefObject<Set<string> | null>,
  cascadeOnChange = false,
  optimizeForFirstRender = false
): ThemeState => {
  'use no memo'

  const { disable } = props
  const parentScope = useContext(ThemeStateContext)
  const parentId = typeof parentScope === 'string' ? parentScope : parentScope.id

  if (!parentId && !isRoot) {
    throw new Error(
      !isProd && process.env.NODE_ENV === 'development'
        ? `${MISSING_THEME_MESSAGE}\n\nLooked for theme${props.name ? ` "${props.name}"` : ''}, but no parent theme context was found (parentId: ${parentId}).`
        : MISSING_THEME_MESSAGE
    )
  }

  const id = useId()
  const propsKey = `${props._outerTheme ? props._outerTheme + '/' : ''}${props.name || ''}${props.forceClassName || ''}${props._themeUpdate?.key || ''}`

  const providesTheme = !disable && (cascadeOnChange || !!props.name)
  if (providesTheme) {
    registerThemeProviderChain(id, parentId, props, keys)
  }

  const ref = useRef<ThemeStateRef>(null as any)
  const r = (ref.current ||= {
    id,
    optimizeForFirstRender,
    renderVersion: 0,
  } as ThemeStateRef)
  r.props = props
  r.propsKey = propsKey
  r.isRoot = isRoot
  r.keys = keys
  if (process.env.THESTRALUI_TARGET === 'native') r.schemeKeys = schemeKeys
  if (r.parentId !== parentId) r.state = undefined
  r.parentId = parentId
  if (!disable) r.renderVersion++

  const [, forceUpdate] = useReducer(incReducer, 0)
  useEffect(() => {
    if (disable) return
    const renderVersion = r.renderVersion

    if (r.unsubscribe && r.subscribedTo !== r.parentId) {
      r.unsubscribe()
    }

    if (r.lastSnap && !states.has(r.id)) {
      states.set(r.id, r.lastSnap)
      r.state = r.lastSnap
    }

    if (providesTheme && !themeProviderParents.has(r.id)) {
      registerThemeProviderChain(r.id, r.parentId, r.props, r.keys)
    }

    if (process.env.THESTRALUI_TARGET === 'native' && !cascadeOnChange && props.name) {
      const scope = r.lastSnap!
      updateNativeStyleScope(id, scope.name, scope.theme)
    }

    const nameKey = props.name && propsKey
    if (!cascadeOnChange && r.committedName !== nameKey) {
      // A named host keeps its scope id between themes. Notify its subscribed
      // descendants even when their React elements were reused by the caller.
      if (r.committedName && props.name) scheduleUpdate(id)
      if (!props.name) {
        themeProviderParents.delete(id)
        if (process.env.THESTRALUI_TARGET === 'native') removeNativeStyleScope(id)
      }
      r.committedName = nameKey
    }

    if (shouldSubscribeToTheme(r, cascadeOnChange)) {
      if (!r.unsubscribe) {
        const pid = r.parentId
        const sid = r.id
        allListeners.set(sid, (forced) => {
          const next = getSnapshotImpl(r, forced ? 'force' : true)
          if (next !== r.lastSnap) {
            r.lastSnap = next
            if (!forced && !r.props.name && r.props.nativeUpdate?.(next)) {
              return
            }
            forceUpdate()
          }
        })

        ;(listenersByParent[pid] ||= new Set()).add(sid)
        r.subscribedTo = pid
        r.unsubscribe = () => {
          allListeners.delete(sid)
          listenersByParent[pid]?.delete(sid)
          r.state = undefined
          states.delete(sid)
          r.unsubscribe = undefined
          r.subscribedTo = undefined
        }
      }
    } else if (r.unsubscribe) {
      r.unsubscribe?.()
    }

    return () => {
      if (r.renderVersion === renderVersion) {
        cleanupThemeState(r)
      }
    }
  })

  if (cascadeOnChange) {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useIsomorphicLayoutEffect(() => {
      if (disable) return
      if (r.committedKey !== undefined && r.committedKey !== propsKey) scheduleUpdate(id)
      r.committedKey = propsKey
    }, [disable, id, r, propsKey])
  }

  if (disable) {
    return (
      states.get(parentId) || {
        id: '',
        name: 'light',
        theme: getConfig().themes.light,
      }
    )
  }

  const state = getSnapshotImpl(r)
  if (process.env.THESTRALUI_TARGET === 'native') state.parentScope = parentScope
  r.lastSnap = state
  return state
}

type SnapshotRef = {
  state?: ThemeState
  committedKey?: string
  id: string
  parentId: string
  props: UseThemeWithStateProps
  propsKey: string
  isRoot: boolean
  keys: MutableRefObject<Set<string> | null>
  schemeKeys?: MutableRefObject<Set<string> | null>
  optimizeForFirstRender: boolean
}

type ThemeStateRef = SnapshotRef & {
  renderVersion: number
  committedName?: UseThemeWithStateProps['name']
  unsubscribe?: () => void
  subscribedTo?: string
  lastSnap?: ThemeState
}

const shouldSubscribeToTheme = (r: ThemeStateRef, cascadeOnChange: boolean): boolean =>
  Boolean(
    r.optimizeForFirstRender ||
    r.isRoot ||
    cascadeOnChange ||
    hasThemeUpdatingProps(r.props) ||
    r.keys.current?.size ||
    r.props.needsUpdate?.()
  )

function cleanupThemeState(r: ThemeStateRef) {
  if (process.env.THESTRALUI_TARGET === 'native' && r.committedName) {
    removeNativeStyleScope(r.id)
  }
  if (r.unsubscribe) {
    r.unsubscribe()
  } else {
    r.state = undefined
    states.delete(r.id)
  }
  themeUpdateLayers.delete(r.id)
  themeProviderParents.delete(r.id)
}

const getSnapshotImpl = (r: SnapshotRef, pendingUpdate?: true | 'force'): ThemeState => {
  const { id, parentId, props, propsKey, isRoot, keys, optimizeForFirstRender } = r
  const schemeKeys = process.env.THESTRALUI_TARGET === 'native' ? r.schemeKeys : undefined
  // useId values repeat across server renders; each hook owns its snapshot.
  let local = r.state
  const parentState = states.get(parentId)

  if (local && !pendingUpdate) {
    if (
      parentState &&
      (local as any)._parentName === parentState.name &&
      (local as any)._parentSchemeAuthored === parentState.schemeAuthored &&
      (local as any)._propsKey === propsKey
    ) {
      return local
    }
  }

  const isSchemeOnlyChange =
    !optimizeForFirstRender &&
    process.env.THESTRALUI_TARGET === 'native' &&
    supportsDynamicColorIOS &&
    getSetting('fastSchemeChange') &&
    local &&
    parentState &&
    local.scheme !== parentState.scheme &&
    getThemeBaseName(local.name) === getThemeBaseName(parentState.name)

  const canSkipForSchemeChange = Boolean(
    isSchemeOnlyChange &&
    keys.current?.size &&
    schemeKeys?.current?.size === keys.current.size
  )

  // forceClassName renders its resolved name as classes, so a nameless one that
  // mirrors its parent still has to re-render when the parent's scheme flips
  const needsUpdate = props.passThrough
    ? false
    : optimizeForFirstRender
      ? true
      : isRoot ||
          props.forceClassName ||
          props.name === 'light' ||
          props.name === 'dark' ||
          props.name === null
        ? true
        : r.committedKey === undefined
          ? true
          : canSkipForSchemeChange
            ? false
            : keys?.current?.size
              ? true
              : props.needsUpdate?.()

  const [rerender, nextRaw] = getNextState(
    local,
    props,
    propsKey,
    isRoot,
    id,
    parentId,
    needsUpdate,
    pendingUpdate
  )

  let next = nextRaw
  if (props._themeUpdate && nextRaw?.theme) {
    const parentTheme = states.get(parentId)?.theme || nextRaw.theme
    const merged = props._themeUpdate.getTheme(parentTheme, nextRaw.name, getConfig())
    if (merged !== nextRaw.theme) {
      next = { ...nextRaw, theme: merged as ThemeParsed }
    }
  }

  if (!local || rerender) {
    local = { ...next }
    r.state = local
  } else if (next !== local) {
    Object.assign(local, next)
  }
  local.id = id
  local.parentId = parentId
  ;(local as any)._parentName = parentState?.name
  // scheme intent can change while the resolved name stays the same.
  ;(local as any)._parentSchemeAuthored = parentState?.schemeAuthored
  ;(local as any)._propsKey = propsKey
  states.set(id, local)

  return local
}

const getNextState = (
  lastState: ThemeState | undefined,
  props: UseThemeWithStateProps,
  propsKey: string,
  isRoot = false,
  id: string,
  parentId: string,
  needsUpdate: boolean | undefined,
  pendingUpdate: boolean | 'force' | undefined
): [boolean, ThemeState] => {
  const parentState = states.get(parentId)

  // passThrough adds no theme of its own, so it mirrors the parent's current
  // state. preferring lastState froze it, and every descendant, on its first theme
  if (props.passThrough) {
    return [false, parentState || lastState || ({ name: '' } as any)]
  }

  themes ||= getConfig().themes

  const outer = props._outerTheme
  const outerName = outer && getNewThemeName(parentState?.name, { name: outer }, true)
  const name =
    !propsKey && (!lastState || !lastState.isNew)
      ? null
      : getNewThemeName(
          outerName || parentState?.name,
          props,
          pendingUpdate === 'force' ? true : !!needsUpdate
        )
  // explicit schemes pin even when resolution reuses the parent's theme name.
  const authoredName = props.name
  const parentSchemeAuthored = !!parentState?.schemeAuthored
  const schemeAuthored = isRoot
    ? !!props.forceClassName
    : parentSchemeAuthored ||
      !!(authoredName && getScheme(authoredName) && authoredName in themes) ||
      !!(outer && getScheme(outer) && outer in themes)
  const intentChanged = schemeAuthored !== parentSchemeAuthored
  const resolvedName = name || outerName || parentState?.name
  const sameAsLast =
    lastState &&
    lastState.name === resolvedName &&
    !!lastState.schemeAuthored === schemeAuthored

  const isSameAsParent = Boolean(
    parentState && resolvedName === parentState.name && !intentChanged
  )
  const shouldRerender = Boolean(
    pendingUpdate === 'force' ||
    (needsUpdate &&
      (pendingUpdate ||
        lastState?.name !== parentState?.name ||
        !!lastState?.schemeAuthored !== schemeAuthored))
  )

  if (isSameAsParent) {
    if (!shouldRerender && sameAsLast) {
      return [false, lastState]
    }
    return [shouldRerender, { ...parentState!, isNew: false }]
  }

  if (!resolvedName) {
    const next = lastState ??
      parentState ??
      rootThemeState ?? {
        id,
        name: 'light',
        theme: getConfig().themes.light,
      }

    if (shouldRerender) {
      return [true, { ...(parentState || lastState || next) }]
    }

    return [false, next]
  }

  // a same-name pin still introduces its own scope.
  const scheme = getAuthoredThemeScheme(themes[resolvedName]) || getScheme(resolvedName)
  const parentInverses = parentState?.inverses ?? 0
  const isInverse = Boolean(parentState && scheme !== parentState.scheme)
  const inverses = parentInverses + (isInverse ? 1 : 0)

  const nextState: ThemeState = {
    id,
    name: resolvedName,
    theme: themes[resolvedName],
    scheme,
    parentId,
    parentName: parentState?.name,
    inverses,
    isInverse,
    schemeAuthored,
    isNew: true,
  }

  if (isRoot) {
    rootThemeState = nextState
  }

  return [pendingUpdate === 'force' || !sameAsLast, nextState]
}

function scheduleUpdate(id: string) {
  const descendants = new Set(listenersByParent[id])
  // Set iteration visits newly added entries once, in parent-before-child order.
  for (const child of descendants) {
    listenersByParent[child]?.forEach((nested) => descendants.add(nested))
  }
  for (const child of descendants) allListeners.get(child)?.()
}

export function getNewThemeName(
  parentName = '',
  props: UseThemeWithStateProps,
  forceUpdate = false
): string | null {
  const { name } = props

  const cacheKey = `${parentName}|${name || ''}|${forceUpdate ? 1 : 0}`
  const cached = themeNameCache.get(cacheKey)
  if (cached !== undefined) return cached

  const result = resolveThemeName(
    parentName,
    name ?? undefined,
    getConfig().themes,
    forceUpdate
  )
  if (themeNameCache.size >= 10_000) {
    themeNameCache.clear()
  }
  themeNameCache.set(cacheKey, result)
  return result
}

export const getThemeNameCacheSize = () => themeNameCache.size

export function resolveThemeName(
  parentName: string,
  name: string | undefined,
  themes: Record<string, any>,
  forceUpdate = false
): string | null {
  const parentParts = parentName ? parentName.split('_') : []
  let found: string | null = null

  if (name) {
    const nameHasScheme = getScheme(name)
    if (nameHasScheme && name in themes) {
      found = name
    }
    if (!found && !nameHasScheme) {
      for (let i = parentParts.length; i >= 0; i--) {
        const base = parentParts.slice(0, i).join('_')
        const potential = base ? `${base}_${name}` : name
        if (potential in themes) {
          found = potential
          break
        }
      }
    }
  }

  if (!forceUpdate && found === parentName && found !== 'light' && found !== 'dark') {
    return null
  }

  return found
}

export const hasThemeUpdatingProps = (props: UseThemeWithStateProps) =>
  'name' in props || 'forceClassName' in props || '_themeUpdate' in props
