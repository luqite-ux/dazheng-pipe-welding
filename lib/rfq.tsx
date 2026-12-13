'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'

export type RfqItem = { key: string; sku: string; name: string; note?: string }

type RfqContextValue = {
  items: RfqItem[]
  add: (item: Omit<RfqItem, 'key'>) => void
  remove: (key: string) => void
  clear: () => void
  open: boolean
  setOpen: (v: boolean) => void
}

const RfqContext = createContext<RfqContextValue | null>(null)

export function RfqProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<RfqItem[]>([])
  const [open, setOpen] = useState(false)

  const add = useCallback((item: Omit<RfqItem, 'key'>) => {
    const key = `${item.sku}|${item.note ?? ''}`
    setItems((prev) => (prev.some((p) => p.key === key) ? prev : [...prev, { ...item, key }]))
    setOpen(true)
  }, [])
  const remove = useCallback((key: string) => setItems((p) => p.filter((i) => i.key !== key)), [])
  const clear = useCallback(() => setItems([]), [])

  const value = useMemo(
    () => ({ items, add, remove, clear, open, setOpen }),
    [items, add, remove, clear, open],
  )
  return <RfqContext.Provider value={value}>{children}</RfqContext.Provider>
}

export function useRfq() {
  const ctx = useContext(RfqContext)
  if (!ctx) throw new Error('useRfq must be used within RfqProvider')
  return ctx
}
