import type { ReactNode } from 'react'
import type { SelectActiveChangeDetails } from './types'

export type SelectMode = 'single' | 'multiple'
export type SelectSelection = string | string[]

export type SelectRegisteredItem = {
  id: symbol
  value: string
  disabled: boolean
  textValue?: string
  label?: ReactNode
}

export type SelectItemRegistration = {
  id: symbol
  update(item: Partial<Omit<SelectRegisteredItem, 'id'>>): void
  setNode(node: unknown): void
  unregister(): void
}

export type SelectItemRegistry = ReturnType<typeof createSelectItemRegistry>

export function activeChangeDetails(
  reason: SelectActiveChangeDetails['reason'],
  index: number,
  event?: unknown,
  trigger?: unknown
): SelectActiveChangeDetails {
  return { reason, index, event, trigger }
}

export function getSelectLabelText(label: ReactNode): string {
  if (typeof label === 'string' || typeof label === 'number') {
    return String(label)
  }
  if (Array.isArray(label)) {
    return label.map(getSelectLabelText).join('')
  }
  if (label && typeof label === 'object' && 'props' in label) {
    return getSelectLabelText((label as any).props?.children)
  }
  return ''
}

export function createSelectItemRegistry(onChange?: () => void) {
  const items: SelectRegisteredItem[] = []
  const labelRegistrations = new Map<string, { label: ReactNode; textValue: string }[]>()
  const registrationsById = new Map<symbol, { textValue?: string; node: any }>()
  const listeners = new Set<() => void>()

  // Values resolve to their first occurrence; registrations have unique IDs.
  let indices: Map<string | symbol, number> | null = null

  const notify = () => {
    indices = null
    onChange?.()
    listeners.forEach((listener) => listener())
  }

  const getItems = () => items

  const findIndex = (key: string | symbol) => {
    if (!indices) {
      indices = new Map()
      for (let index = items.length - 1; index >= 0; index--) {
        const item = items[index]
        indices.set(item.value, index)
        indices.set(item.id, index)
      }
    }
    return indices.get(key) ?? -1
  }

  const getIndex: (value: string) => number = findIndex
  const getItem = (value: string): SelectRegisteredItem | undefined =>
    items[getIndex(value)]

  /** the mounted nodes in item order; the owner mirrors this into its list ref */
  const getNode = (item?: SelectRegisteredItem) =>
    item ? (registrationsById.get(item.id)?.node ?? null) : null
  const getNodes = () => items.map(getNode)

  const getRegisteredLabel = (value: string) => labelRegistrations.get(value)?.at(-1)

  const applyRegisteredLabel = (value: string) => {
    const registeredLabel = getRegisteredLabel(value)
    let changed = false
    for (const item of items) {
      if (item.value !== value) continue
      const nextLabel = registeredLabel?.label
      const nextTextValue =
        registrationsById.get(item.id)?.textValue || registeredLabel?.textValue
      if (item.label !== nextLabel || item.textValue !== nextTextValue) {
        item.label = nextLabel
        item.textValue = nextTextValue
        changed = true
      }
    }
    if (changed) notify()
  }

  const compareNodes = (aNode: any, bNode: any) => {
    if (!bNode || typeof aNode?.compareDocumentPosition !== 'function') return 0
    const position = aNode.compareDocumentPosition(bNode)
    if (position & 1) return 0 // Disconnected nodes have no shared document order.
    if (position & 4) return -1
    if (position & 2) return 1
    return 0
  }

  const registerItem = (
    item: Omit<SelectRegisteredItem, 'id'>
  ): SelectItemRegistration => {
    const id = Symbol(item.value)
    const registeredLabel = getRegisteredLabel(item.value)
    const registeredItem: SelectRegisteredItem = {
      ...item,
      ...registeredLabel,
      textValue: item.textValue ?? registeredLabel?.textValue,
      id,
    }
    const registration = { textValue: item.textValue, node: null as unknown }
    registrationsById.set(id, registration)
    items.push(registeredItem)
    notify()

    return {
      id,
      update(next) {
        const index = findIndex(id)
        if (index < 0) return
        const current = items[index]
        if ('textValue' in next) {
          registration.textValue = next.textValue
        }
        const nextItem = { ...current, ...next }
        if (next.value !== undefined && next.value !== current.value) {
          const nextLabel = getRegisteredLabel(next.value)
          nextItem.label = nextLabel?.label
        }
        nextItem.textValue =
          registration.textValue ||
          getSelectLabelText(nextItem.label) ||
          (nextItem.label ? nextItem.value : undefined)
        const changed = Object.entries(next).some(
          ([key, value]) => current[key as keyof SelectRegisteredItem] !== value
        )
        const textValueChanged = current.textValue !== nextItem.textValue
        if (!changed && !textValueChanged) return
        items[index] = nextItem
        notify()
      },
      setNode(node) {
        if (registration.node === (node ?? null)) {
          if (typeof (node as Node | null)?.compareDocumentPosition !== 'function') return
          // React can move a keyed DOM node without replacing its ref.
          const index = findIndex(id)
          if (
            index < 0 ||
            (compareNodes(getNode(items[index - 1]), node) <= 0 &&
              compareNodes(node, getNode(items[index + 1])) <= 0)
          )
            return
        }
        registration.node = node || null
        if (node) items.sort((a, b) => compareNodes(getNode(a), getNode(b)))
        notify()
      },
      unregister() {
        const index = findIndex(id)
        if (index < 0) return
        items.splice(index, 1)
        registrationsById.delete(id)
        registration.node = null
        notify()
      },
    }
  }

  const registerLabel = (value: string, label: ReactNode, textValue?: string) => {
    const registration = {
      label,
      textValue: textValue || getSelectLabelText(label) || value,
    }
    const registrations = labelRegistrations.get(value) ?? []
    registrations.push(registration)
    labelRegistrations.set(value, registrations)
    applyRegisteredLabel(value)

    return () => {
      const index = registrations.indexOf(registration)
      if (index < 0) return
      registrations.splice(index, 1)
      if (!registrations.length) labelRegistrations.delete(value)
      applyRegisteredLabel(value)
    }
  }

  const firstEnabledIndex = () => items.findIndex((item) => !item.disabled)

  const findEnabledIndex = (start: number, direction: 1 | -1, search?: string) => {
    for (let offset = 1; offset <= items.length; offset++) {
      const index = (start + direction * offset + items.length) % items.length
      const item = items[index]
      if (
        !item?.disabled &&
        (!search || typeaheadLabel(item).toLocaleLowerCase().startsWith(search))
      )
        return index
    }
    return -1
  }

  const nextEnabledIndex = (fromIndex: number | null, direction: 1 | -1) => {
    const start =
      fromIndex == null || fromIndex < 0 || fromIndex >= items.length
        ? direction === 1
          ? -1
          : 0
        : fromIndex
    return findEnabledIndex(start, direction)
  }

  const findTypeaheadIndex = (search: string, fromIndex: number | null) => {
    const normalized = search.trim().toLocaleLowerCase()
    const start = fromIndex == null || fromIndex < 0 ? -1 : fromIndex
    return normalized ? findEnabledIndex(start, 1, normalized) : -1
  }

  return {
    subscribe(listener: () => void) {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    registerItem,
    registerLabel,
    getItems,
    getItem,
    getIndex,
    getNodes,
    firstEnabledIndex,
    nextEnabledIndex,
    findTypeaheadIndex,
    getDisabledIndices: () =>
      items.flatMap((item, index) => (item.disabled ? [index] : [])),
    getTypeaheadLabels: () => items.map(typeaheadLabel),
  }
}

function typeaheadLabel(item: SelectRegisteredItem) {
  return item.textValue || getSelectLabelText(item.label) || item.value
}

export function normalizeSelectSelection(
  mode: SelectMode,
  value: SelectSelection | undefined
): SelectSelection {
  if (mode === 'single') {
    return typeof value === 'string' ? value : ''
  }
  const values = Array.isArray(value) ? value : []
  return [...new Set(values)]
}

export function selectedValuesFromSelection(
  mode: SelectMode,
  value: SelectSelection | undefined
): string[] {
  const normalized = normalizeSelectSelection(mode, value)
  return mode === 'multiple'
    ? (normalized as string[])
    : normalized
      ? [normalized as string]
      : []
}

export function createSelectSelectionController({
  mode: initialMode,
  value: initialValue,
  registry,
}: {
  mode: SelectMode
  value: SelectSelection
  registry: SelectItemRegistry
}) {
  let mode = initialMode
  let value = normalizeSelectSelection(mode, initialValue)
  let activeIndex: number | null = null

  const selectedValues = () => selectedValuesFromSelection(mode, value)

  const setValue = (nextValue: SelectSelection) => {
    value = normalizeSelectSelection(mode, nextValue)
    return value
  }

  const setMode = (nextMode: SelectMode) => {
    if (mode !== nextMode) {
      mode = nextMode
      setValue(value)
    }
    return value
  }

  const isSelected = (itemValue: string) => selectedValues().includes(itemValue)

  const toggle = (itemValue: string) => {
    const item = registry.getItem(itemValue)
    if (!item || item.disabled) return value
    if (mode === 'single') {
      value = itemValue
      return value
    }
    const current = selectedValues()
    value = current.includes(itemValue)
      ? current.filter((currentValue) => currentValue !== itemValue)
      : [...current, itemValue]
    return value
  }

  const selectionAnchor = () => {
    const values = selectedValues()
    for (let index = values.length - 1; index >= 0; index--) {
      const item = registry.getItem(values[index])
      if (item) return item
    }
    const firstEnabledIndex = registry.firstEnabledIndex()
    return firstEnabledIndex < 0 ? undefined : registry.getItems()[firstEnabledIndex]
  }

  const selectionAnchorIndex = () => {
    const anchor = selectionAnchor()
    return anchor ? registry.getIndex(anchor.value) : -1
  }

  const initialActiveIndex = () => {
    const anchorIndex = selectionAnchorIndex()
    const anchor = anchorIndex < 0 ? undefined : registry.getItems()[anchorIndex]
    return anchor && !anchor.disabled ? anchorIndex : registry.firstEnabledIndex()
  }

  const activeItem = () =>
    activeIndex == null ? undefined : registry.getItems()[activeIndex]

  const moveActive = (direction: 1 | -1) => {
    const nextIndex = registry.nextEnabledIndex(activeIndex, direction)
    activeIndex = nextIndex < 0 ? null : nextIndex
    return activeItem()
  }

  return {
    registry,
    get mode() {
      return mode
    },
    get value() {
      return value
    },
    get activeIndex() {
      return activeIndex
    },
    get activeItem() {
      return activeItem()
    },
    get shouldCloseOnSelect() {
      return mode === 'single'
    },
    setMode,
    setValue,
    isSelected,
    toggle,
    selectionAnchor,
    selectionAnchorIndex,
    initialActiveIndex,
    setActiveIndex(index: number | null) {
      activeIndex = index
    },
    moveActive,
  }
}

export function getSelectListboxProps(mode: SelectMode) {
  return {
    role: 'listbox' as const,
    'aria-multiselectable': mode === 'multiple' ? true : undefined,
  }
}

export function getSelectOptionProps(
  mode: SelectMode,
  selected: boolean,
  disabled: boolean,
  platform: 'web' | 'native'
) {
  if (platform === 'native') {
    return {
      accessibilityRole:
        mode === 'multiple' ? ('checkbox' as const) : ('button' as const),
      accessibilityState: {
        selected: mode === 'single' ? selected : undefined,
        checked: mode === 'multiple' ? selected : undefined,
        disabled,
      },
    }
  }
  return { ...getWebOptionProps(selected, disabled) }
}

export function getWebOptionProps(selected: boolean, disabled: boolean) {
  return {
    role: 'option' as const,
    'aria-selected': selected,
    'aria-disabled': disabled || undefined,
  }
}
