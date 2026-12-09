import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { safeStorage, writeStorage } from '../lib/format'
import { findProduct } from '../lib/products'

const STORAGE_KEY = 'the-corner-cart-v1'
const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => safeStorage(STORAGE_KEY, []))
  const [isOpen, setIsOpen] = useState(false)
  const [checkoutMode, setCheckoutMode] = useState(false)

  useEffect(() => {
    writeStorage(STORAGE_KEY, items)
  }, [items])

  const addItem = useCallback((productId) => {
    const product = findProduct(productId)
    if (!product) return
    setItems((prev) => {
      const existing = prev.find((i) => i.id === productId)
      if (existing) {
        return prev.map((i) => (i.id === productId ? { ...i, qty: i.qty + 1 } : i))
      }
      return [...prev, { id: productId, qty: 1 }]
    })
  }, [])

  const removeItem = useCallback((productId) => {
    setItems((prev) => prev.filter((i) => i.id !== productId))
  }, [])

  const increment = useCallback((productId) => {
    setItems((prev) => prev.map((i) => (i.id === productId ? { ...i, qty: i.qty + 1 } : i)))
  }, [])

  const decrement = useCallback((productId) => {
    setItems((prev) =>
      prev
        .map((i) => (i.id === productId ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0)
    )
  }, [])

  const clear = useCallback(() => setItems([]), [])

  const detailed = useMemo(() => {
    return items
      .map((item) => {
        const product = findProduct(item.id)
        if (!product) return null
        return { ...product, qty: item.qty, subtotal: product.price * item.qty }
      })
      .filter(Boolean)
  }, [items])

  const total = useMemo(() => detailed.reduce((acc, i) => acc + i.subtotal, 0), [detailed])
  const count = useMemo(() => detailed.reduce((acc, i) => acc + i.qty, 0), [detailed])

  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])
  const startCheckout = useCallback(() => {
    setCheckoutMode(true)
    setIsOpen(true)
  }, [])
  const stopCheckout = useCallback(() => setCheckoutMode(false), [])

  const value = {
    items: detailed,
    total,
    count,
    isOpen,
    checkoutMode,
    addItem,
    removeItem,
    increment,
    decrement,
    clear,
    openCart,
    closeCart,
    startCheckout,
    stopCheckout
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
