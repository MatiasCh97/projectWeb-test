"use client"

import { useState } from "react"

type Service = {
  title: string
  price: number
}

export default function PaymentButton({ service }: { service: Service }) {
  const [loading, setLoading] = useState(false)

  const handlePayment = async () => {
    try {
      setLoading(true)

      const res = await fetch("/api/payment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: service.title,
          price: service.price,
        }),
      })

      const data = await res.json()

      if (data.url) {
        window.location.href = data.url
      } else {
        alert("Error al generar el pago")
      }

    } catch (error) {
      console.error(error)
      alert("Error en el pago")
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      onClick={handlePayment}
      disabled={loading}
      className="
        w-full
        bg-gradient-to-r from-[#00AEEF] to-[#0077b6]
        text-white
        py-3
        rounded-xl
        font-medium
        shadow-lg
        hover:scale-105
        transition
        disabled:opacity-50
      "
    >
      {loading ? "Procesando..." : "💳 Pagar con Mercado Pago"}
    </button>
  )
}