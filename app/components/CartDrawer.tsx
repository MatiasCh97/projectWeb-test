"use client"

import { useEffect, useRef, useState } from "react"
import { useCart } from "@/app/context/CartContext"

export default function CartDrawer() {
  const { items, removeItem, total } = useCart()
  const [open, setOpen] = useState(false)

  const drawerRef = useRef<HTMLDivElement>(null)

  // 🔥 Toggle desde botón
  useEffect(() => {
    const toggle = () => setOpen((prev) => !prev)
    window.addEventListener("toggle-cart", toggle)
    return () => window.removeEventListener("toggle-cart", toggle)
  }, [])

  // 🔥 Click afuera = cerrar
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        drawerRef.current &&
        !drawerRef.current.contains(event.target as Node)
      ) {
        setOpen(false)
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleClickOutside)
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [open])

  return (
    <div
      className={`fixed inset-0 z-50 ${
        open ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      {/* 🔥 Overlay oscuro */}
      <div
        className={`absolute inset-0 bg-black/50 transition ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* 🔥 Drawer */}
      <div
        ref={drawerRef}
        className={`absolute top-0 right-0 h-full w-80 bg-[#0f0f0f] border-l border-white/10 p-6 transform transition duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <h2 className="text-xl font-semibold mb-4">🛒 Carrito</h2>

        {items.length === 0 ? (
          <p className="text-gray-400 text-sm">No hay productos</p>
        ) : (
          <div className="flex flex-col gap-3">
            {items.map((item, i) => (
              <div
                key={i}
                className="flex justify-between items-center border-b border-white/10 pb-2"
              >
                <div>
                  <p className="text-sm">{item.title}</p>
                  <span className="text-xs text-gray-400">
                    ${item.price}
                  </span>
                </div>

                <button
                  onClick={() => removeItem(item.title)}
                  className="text-red-400 hover:text-red-500"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

        {/* TOTAL */}
        <div className="mt-6 border-t border-white/10 pt-4">
          <p className="flex justify-between text-lg font-semibold">
            <span>Total:</span>
            <span>${total}</span>
          </p>

          <button
            className="mt-4 w-full bg-gradient-to-r from-blue-500 to-purple-500 py-3 rounded-lg hover:scale-105 transition"
          >
            Pagar con Mercado Pago
          </button>
        </div>
      </div>
    </div>
  )
}