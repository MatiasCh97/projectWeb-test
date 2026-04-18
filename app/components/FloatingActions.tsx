"use client"

import CartButton from "./CartButton"
import WhatsAppButton from "./WhatsAppButton"

export default function FloatingActions() {
  return (
    <div className="
      fixed 
      bottom-6 
      right-6 
      flex 
      flex-col 
      gap-3 
      z-50
    ">
      {/* 🛒 arriba */}
      <CartButton />

      {/* 💬 abajo */}
      <WhatsAppButton />
    </div>
  )
}