'use client'

import { createContext, useContext, useMemo, type ReactNode } from 'react'
import english from './messages/en'

export type MessageCatalog = typeof english
const MessageContext = createContext(english)

export function useMessages(): Readonly<MessageCatalog> {
  return useContext(MessageContext)
}

/** Component props override these messages. Omitted entries inherit the enclosing catalog. */
export function MessageProvider({
  messages,
  children,
}: {
  messages: Partial<MessageCatalog>
  children?: ReactNode
}) {
  const parent = useMessages()
  const value = useMemo(() => {
    const merged = { ...parent }
    for (const key of Object.keys(messages) as (keyof MessageCatalog)[]) {
      const message = messages[key]
      if (message !== undefined) merged[key] = message
    }
    return merged
  }, [messages, parent])
  return <MessageContext.Provider value={value}>{children}</MessageContext.Provider>
}
