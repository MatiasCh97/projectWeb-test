"use client"

import { motion } from "framer-motion"
import TypingText from "./TypingText"

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center px-6 pt-20">
      
      {/* Nombre */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-sm text-gray-400 mb-2"
      >
        Matías Chaparro
      </motion.p>

      {/* Título */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl md:text-6xl font-bold mb-6 leading-tight text-center"
      >
        Desarrollo de{" "}
        <span className="bg-gradient-to-r from-white to-gray-400 text-transparent bg-clip-text">
          <TypingText />
        </span>
      </motion.h1>

      {/* Descripción */}
      <motion.p
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="max-w-xl text-gray-400 mb-8"
      >
        Creo sistemas web, APIs y automatizaciones que optimizan procesos y ayudan a escalar negocios.
      </motion.p>

      {/* Botones */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex gap-4"
      >
        <a
          href="#projects"
          className="bg-white text-black px-6 py-3 rounded-xl font-medium hover:scale-105 transition"
        >
          Ver proyectos
        </a>

        <a
          href="#contact"
          className="border border-white px-6 py-3 rounded-xl font-medium hover:bg-white hover:text-black transition"
        >
          Contacto
        </a>
      </motion.div>

    </section>
  )
}