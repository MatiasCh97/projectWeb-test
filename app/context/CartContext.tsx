"use client"

import { createContext, useContext, useState } from "react"

type Item = {
  title: string
  price: number
}

type CartContextType = {
  items: Item[]
  addItem: (item: Item) => void
  removeItem: (title: string) => void
  total: number
}

const CartContext = createContext<CartContextType | null>(null)

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [items, setItems] = useState<Item[]>([])

  const addItem = (item: Item) => {
    setItems((prev) => [...prev, item])
  }

  const removeItem = (title: string) => {
    setItems((prev) => prev.filter((i) => i.title !== title))
  }

  const total = items.reduce((acc, item) => acc + item.price, 0)

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, total }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart debe usarse dentro de CartProvider")
  return ctx
}