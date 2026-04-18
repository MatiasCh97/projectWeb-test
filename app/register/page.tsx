"use client"

import { useState } from "react"
import Link from "next/link"
import { supabase } from "@/app/lib/supabase"
import { useRouter } from "next/navigation"
import { useGoogleReCaptcha } from "react-google-recaptcha-v3"

export default function RegisterPage() {
  const router = useRouter()
  const { executeRecaptcha } = useGoogleReCaptcha()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [loading, setLoading] = useState(false)

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!executeRecaptcha) {
      alert("Recaptcha no disponible")
      return
    }

    setLoading(true)

    try {
      // 🔥 token recaptcha
      const token = await executeRecaptcha("register")
      console.log("Recaptcha token:", token)

      // 🔥 registro en Supabase
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name,
          },
        },
      })

      if (error) {
        alert(error.message)
      } else {
        alert("Usuario creado correctamente")
        router.push("/login")
      }

    } catch (err) {
      console.error(err)
      alert("Error inesperado")
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-[#111] border border-white/10 rounded-2xl p-8">

        <h1 className="text-2xl font-bold mb-6 text-center">
          Crear cuenta
        </h1>

        <form onSubmit={handleRegister} className="flex flex-col gap-4">

          <input
            placeholder="Nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-lg px-4 py-3"
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-lg px-4 py-3"
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-black/50 border border-white/10 rounded-lg px-4 py-3"
          />

          <button
            disabled={loading}
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-lg disabled:opacity-50"
          >
            {loading ? "Creando..." : "Crear cuenta"}
          </button>

        </form>

        {/* 🔥 LINK A LOGIN */}
        <p className="text-center text-sm text-gray-400 mt-6">
          ¿Ya tenés cuenta?{" "}
          <Link
            href="/login"
            className="text-blue-400 hover:underline"
          >
            Iniciar sesión
          </Link>
        </p>

      </div>
    </div>
  )
}