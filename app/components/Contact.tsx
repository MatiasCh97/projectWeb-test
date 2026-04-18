"use client"

import { motion } from "framer-motion"

export default function Contact() {
  return (
    <section id="contact" className="py-24  min-h-screen px-6 max-w-4xl mx-auto text-center">
      
      <motion.h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
        Contacto
      </motion.h2>

      <p className="text-gray-400 mb-10">
        ¿Querés trabajar conmigo? Estoy disponible.
      </p>

      <div className="bg-[#111111] border border-white/10 rounded-2xl p-8 backdrop-blur-xl">

        <div className="flex flex-col gap-4">

          <a
            href="mailto:matiastadeochaparro@gmail.com"
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-xl hover:scale-105 transition"
          >
            Enviar Email
          </a>

          <a
            href="#"
            className="border border-white/20 py-3 rounded-xl hover:bg-white hover:text-black transition"
          >
            GitHub
          </a>

          <a
            href="#"
            className="border border-white/20 py-3 rounded-xl hover:bg-white hover:text-black transition"
          >
            LinkedIn
          </a>

        </div>

      </div>

    </section>
  )
}