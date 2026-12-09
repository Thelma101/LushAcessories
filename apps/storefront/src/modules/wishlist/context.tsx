"use client"

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react"

export type WishlistItem = {
  id: string
  handle: string
  title: string
  thumbnail?: string | null
  addedAt: number
}

type WishlistContextValue = {
  items: WishlistItem[]
  isWishlisted: (id: string) => boolean
  toggle: (item: Omit<WishlistItem, "addedAt">) => void
  remove: (id: string) => void
  clear: () => void
}

const STORAGE_KEY = "lush_wishlist_v1"

const WishlistContext = createContext<WishlistContextValue | null>(null)

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<WishlistItem[]>([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        setItems(JSON.parse(raw) as WishlistItem[])
      }
    } catch {
      // ignore
    }
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items, ready])

  const isWishlisted = useCallback(
    (id: string) => items.some((i) => i.id === id),
    [items]
  )

  const toggle = useCallback((item: Omit<WishlistItem, "addedAt">) => {
    setItems((prev) => {
      if (prev.some((i) => i.id === item.id)) {
        return prev.filter((i) => i.id !== item.id)
      }
      return [...prev, { ...item, addedAt: Date.now() }]
    })
  }, [])

  const remove = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id))
  }, [])

  const clear = useCallback(() => setItems([]), [])

  const value = useMemo(
    () => ({ items, isWishlisted, toggle, remove, clear }),
    [items, isWishlisted, toggle, remove, clear]
  )

  return (
    <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
  )
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) {
    throw new Error("useWishlist must be used within WishlistProvider")
  }
  return ctx
}
