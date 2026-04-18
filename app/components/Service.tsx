"use client"

import SectionWrapper, { item } from "./SectionWrapper"
import { motion } from "framer-motion"

export default function Service() {
  const services = [
    "Desarrollo Web",
    "APIs y Backend",
    "Automatización",
    "Integraciones",
    "Docker & Cloud",
  ]

  return (
    <SectionWrapper>
      <section id="service" className="py-20 px-6">
        <h2 className="text-3xl font-bold mb-10 text-center">
          Servicios
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={i}
              variants={item}
              className="border border-gray-800 p-6 rounded-xl 
              hover:scale-105 hover:border-white transition duration-300"
            >
              {s}
            </motion.div>
          ))}
        </div>
      </section>
    </SectionWrapper>
  )
}