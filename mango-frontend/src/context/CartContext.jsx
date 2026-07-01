import { createContext, useContext, useEffect, useState, useCallback } from 'react'

const CartContext = createContext(null)

const STORAGE_KEY = 'mangobite_cart_v1'

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    if (typeof window === 'undefined') return []
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // ignore quota errors
    }
  }, [items])

  const addItem = useCallback((product, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id)
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + qty } : i))
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          seller: product.seller,
          price: product.price,
          originalPrice: product.originalPrice,
          theme: product.theme,
          tags: product.tags,
          qty,
        },
      ]
    })
  }, [])

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((i) => i.id !== id))
  }, [])

  const updateQty = useCallback((id, qty) => {
    if (qty < 1) return
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)))
  }, [])

  const clear = useCallback(() => setItems([]), [])

  const totalItems = items.reduce((sum, i) => sum + i.qty, 0)
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)
  const originalTotal = items.reduce((sum, i) => sum + (i.originalPrice || i.price) * i.qty, 0)
  const savings = originalTotal - subtotal
  const tax = Math.round(subtotal * 0.18) // 18% GST
  const total = subtotal + tax

  const value = {
    items,
    addItem,
    removeItem,
    updateQty,
    clear,
    totalItems,
    subtotal,
    originalTotal,
    savings,
    tax,
    total,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
