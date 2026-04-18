"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { supabase } from "@/app/lib/supabase"

const sections = ["services", "projects", "about", "contact"]

export default function Navbar() {
  const [active, setActive] = useState("")
  const [user, setUser] = useState<any>(null)
  const [openDropdown, setOpenDropdown] = useState(false)
  const [openMobile, setOpenMobile] = useState(false)

  const dropdownRef = useRef<HTMLDivElement>(null)

  // 🔥 Usuario
  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser()

      if (data.user) {
        setUser({
          name: data.user.user_metadata?.name || "Usuario",
          email: data.user.email,
        })
      }
    }

    getUser()
  }, [])

  // 🔥 Scroll activo
  useEffect(() => {
    const handleScroll = () => {
      let current = ""

      sections.forEach((section) => {
        const el = document.getElementById(section)
        if (el) {
          const top = el.offsetTop - 100
          if (window.scrollY >= top) {
            current = section
          }
        }
      })

      setActive(current)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // 🔥 cerrar dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () =>
      document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    window.location.reload()
  }

  return (
    <>
      {/* 🔝 NAVBAR */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full px-4">
        <div className="flex items-center justify-between max-w-6xl mx-auto bg-black/70 backdrop-blur-md border border-white/10 rounded-full px-4 py-3">

          {/* LOGO */}
        <div className="w-24 h-6" />

          {/* 🖥 DESKTOP */}
          <div className="hidden md:flex items-center gap-6">

            {sections.map((sec) => (
              <a
                key={sec}
                href={`#${sec}`}
                className={`relative text-sm capitalize transition ${
                  active === sec ? "text-white" : "text-gray-400"
                }`}
              >
                {sec}
                {active === sec && (
                  <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-white rounded-full" />
                )}
              </a>
            ))}

            {/* LOGIN / USER */}
            {!user && (
              <Link
                href="/login"
                className="ml-4 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm"
              >
                Login
              </Link>
            )}

            {user && (
              <div className="relative ml-4" ref={dropdownRef}>
               <button
  onClick={() => setOpenDropdown(!openDropdown)}
  className="flex items-center gap-2"
>
  {/* Avatar */}
  <div className="
    w-8 h-8 rounded-full
    bg-gradient-to-r from-blue-500 to-purple-500
    flex items-center justify-center
    text-white font-bold
  ">
    {user.name?.charAt(0).toUpperCase()}
  </div>

  {/* 🔥 TEXTO DESKTOP */}
  <div className="hidden md:flex items-center gap-2">
    <span className="text-white font-semibold">
      {user.name}
    </span>
  </div>
</button>
                {openDropdown && (
                  <div className="absolute right-0 mt-3 w-48 bg-[#111] border border-white/10 rounded-xl shadow-lg overflow-hidden">
                    <button className="w-full text-left px-4 py-3 text-sm hover:bg-white/10">
                      Modificar datos
                    </button>

                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 text-sm text-red-400 hover:bg-red-500/20"
                    >
                      Cerrar sesión
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 📱 MOBILE BUTTON */}
          <button
            onClick={() => setOpenMobile(true)}
            className="md:hidden text-white text-xl"
          >
            ☰
          </button>

        </div>
      </nav>

      {/* 📱 MOBILE MENU */}
      {openMobile && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-lg flex flex-col items-center justify-center gap-8">

          {/* CERRAR */}
          <button
            onClick={() => setOpenMobile(false)}
            className="absolute top-6 right-6 text-white text-2xl"
          >
            ✕
          </button>

          {/* LINKS */}
          {sections.map((sec) => (
            <a
              key={sec}
              href={`#${sec}`}
              onClick={() => setOpenMobile(false)}
              className="text-2xl text-white capitalize"
            >
              {sec}
            </a>
          ))}

          {/* LOGIN / USER */}
          {!user && (
            <Link
              href="/login"
              onClick={() => setOpenMobile(false)}
              className="mt-6 px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white"
            >
              Login
            </Link>
          )}

         {user && (
  <div className="flex flex-col items-center gap-4 mt-6">

    <p className="text-white text-lg">
      Hola, {user.name}
    </p>

    <button
      className="
        px-6 py-2
        rounded-lg
        border border-white/10
        text-white
        hover:bg-white/10
        transition
      "
    >
      Modificar datos
    </button>

    <button
      onClick={handleLogout}
      className="
        px-6 py-2
        rounded-lg
        text-red-400
        hover:bg-red-500/20
        transition
      "
    >
      Cerrar sesión
    </button>

  </div>
)}
        </div>
      )}
    </>
  )
}