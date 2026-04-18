"use client"

import { useState } from "react"
import Link from "next/link"
import { supabase } from "@/app/lib/supabase"
import { useRouter } from "next/navigation"
import { useGoogleReCaptcha } from "react-google-recaptcha-v3"

export default function LoginPage() {
  const router = useRouter()
  const { executeRecaptcha } = useGoogleReCaptcha()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!executeRecaptcha) {
      alert("Recaptcha no disponible")
      return
    }

    setLoading(true)

    try {
      // 🔥 token reCAPTCHA
      const token = await executeRecaptcha("login")

      // 👉 opcional: enviar token a tu backend para validarlo
      console.log("Recaptcha token:", token)

      // 🔥 login con Supabase
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        alert(error.message)
      } else {
        router.push("/")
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
          Iniciar sesión
        </h1>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">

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
            {loading ? "Ingresando..." : "Ingresar"}
          </button>

        </form>

        {/* 🔥 REGISTER LINK */}
        <p className="text-center text-sm text-gray-400 mt-6">
          ¿No tenés cuenta?{" "}
          <Link
            href="/register"
            className="text-blue-400 hover:underline"
          >
            Registrate
          </Link>
        </p>

      </div>
    </div>
  )
}