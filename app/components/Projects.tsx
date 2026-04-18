"use client"

const projects = [
  {
    title: "Sistema de Gestión",
    description: "App fullstack con autenticación, dashboard y base de datos",
  },
  {
    title: "E-commerce",
    description: "Tienda online con pagos integrados y panel admin",
  },
  {
    title: "Automatización",
    description: "Scripts y APIs para optimizar procesos empresariales",
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6">
      <h2 className="text-3xl font-bold text-center mb-12">
        Proyectos
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

        {projects.map((project, i) => (
          <div
            key={i}
            className="
              group
              bg-[#111]
              border border-white/10
              rounded-2xl
              p-6
              relative
              overflow-hidden
              transition
              hover:scale-105
            "
          >
            {/* 🔥 fondo animado */}
            <div className="
              absolute inset-0 
              bg-gradient-to-br from-blue-500/10 to-purple-500/10
              opacity-0 group-hover:opacity-100
              transition
            " />

            {/* contenido */}
            <div className="relative z-10">
              <h3 className="text-xl font-semibold mb-3">
                {project.title}
              </h3>

              <p className="text-gray-400">
                {project.description}
              </p>
            </div>

            {/* línea animada */}
            <div className="
              absolute bottom-0 left-0 h-[2px] w-0
              bg-gradient-to-r from-blue-500 to-purple-500
              group-hover:w-full
              transition-all duration-500
            " />
          </div>
        ))}

      </div>
    </section>
  )
}