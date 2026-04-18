"use client"

import { useCart } from "@/app/context/CartContext"

export default function CartButton() {
  const { items } = useCart()

  return (
    <button
      onClick={() => window.dispatchEvent(new Event("toggle-cart"))}
      className="
        relative
        bg-gradient-to-r from-blue-500 to-purple-500
        text-white
        p-4
        rounded-full
        shadow-lg
        hover:scale-110
        transition
      "
    >
      🛒

      {/* 🔥 BADGE */}
      {items.length > 0 && (
        <span
          className="
            absolute
            -top-1
            -right-1
            bg-red-500
            text-white
            text-xs
            w-5 h-5
            flex items-center justify-center
            rounded-full
            font-bold
          "
        >
          {items.length}
        </span>
      )}

    </button>
  )
}