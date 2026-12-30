import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { MenuItem } from '../data/menu'

export type CartLine = { id: string; qty: number }

type CartValue = {
  lines: CartLine[]
  items: { item: MenuItem; qty: number }[]
  count: number
  subtotal: number
  add: (id: string, qty?: number) => void
  setQty: (id: string, qty: number) => void
  remove: (id: string) => void
  clear: () => void
  lastAdded: string | null
}

const CartContext = createContext<CartValue | null>(null)
const KEY = 'br-cart-v1'

export function CartProvider({ children, catalog }: { children: ReactNode; catalog: MenuItem[] }) {
  const [lines, setLines] = useState<CartLine[]>(() => {
    try {
      const raw = localStorage.getItem(KEY)
      const parsed = raw ? (JSON.parse(raw) as CartLine[]) : []
      return Array.isArray(parsed) ? parsed.filter((l) => l && typeof l.id === 'string' && l.qty > 0) : []
    } catch {
      return []
    }
  })
  const [lastAdded, setLastAdded] = useState<string | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines))
    } catch {
      /* storage may be unavailable */
    }
  }, [lines])

  useEffect(() => {
    if (!lastAdded) return
    const t = window.setTimeout(() => setLastAdded(null), 1600)
    return () => window.clearTimeout(t)
  }, [lastAdded])

  const add = useCallback((id: string, qty = 1) => {
    setLines((prev) => {
      const found = prev.find((l) => l.id === id)
      if (found) return prev.map((l) => (l.id === id ? { ...l, qty: Math.min(99, l.qty + qty) } : l))
      return [...prev, { id, qty: Math.min(99, qty) }]
    })
    setLastAdded(id)
  }, [])

  const setQty = useCallback((id: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => l.id !== id)
        : prev.map((l) => (l.id === id ? { ...l, qty: Math.min(99, Math.round(qty)) } : l)),
    )
  }, [])

  const remove = useCallback((id: string) => setLines((prev) => prev.filter((l) => l.id !== id)), [])
  const clear = useCallback(() => setLines([]), [])

  const value = useMemo<CartValue>(() => {
    const items = lines
      .map((l) => {
        const item = catalog.find((c) => c.id === l.id)
        return item ? { item, qty: l.qty } : null
      })
      .filter((x): x is { item: MenuItem; qty: number } => x !== null)
    return {
      lines,
      items,
      count: items.reduce((s, l) => s + l.qty, 0),
      subtotal: items.reduce((s, l) => s + l.qty * l.item.price, 0),
      add,
      setQty,
      remove,
      clear,
      lastAdded,
    }
  }, [lines, catalog, add, setQty, remove, clear, lastAdded])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
