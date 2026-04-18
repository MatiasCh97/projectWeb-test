"use client"

import { usePathname } from "next/navigation"
import Navbar from "./Navbar"
import FloatingActions from "./FloatingActions"
import CartDrawer from "./CartDrawer"
import { CartProvider } from "@/app/context/CartContext"

export default function LayoutClient({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  // 🔥 Detectar páginas de auth
  const isAuthPage =
    pathname === "/login" || pathname === "/register"

  return (
    <CartProvider>

      {/* 🔝 Navbar */}
      {!isAuthPage && <Navbar />}

      {/* 📄 Contenido */}
      {children}

      {/* 🛒 + 💬 Acciones flotantes */}
      {!isAuthPage && <FloatingActions />}

      {/* 🧾 Drawer del carrito */}
      {!isAuthPage && <CartDrawer />}

    </CartProvider>
  )
}