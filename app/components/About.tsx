"use client"

import { motion } from "framer-motion"

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-5xl mx-auto">
      
      <motion.h2 className="text-3xl font-bold mb-10 text-center bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
        Sobre mí
      </motion.h2>

      <div className="bg-[#111111] border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
        
        <p className="text-gray-300 leading-relaxed mb-6">
          Soy desarrollador full stack enfocado en aplicaciones web, APIs y automatización.
        </p>

        <div className="flex flex-wrap gap-3 mt-4">
          {["React", "Next.js", "Node.js", "TypeScript", "Docker"].map((skill) => (
            <span
              key={skill}
              className="text-sm px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20"
            >
              {skill}
            </span>
          ))}
        </div>

      </div>

    </section>
  )
}