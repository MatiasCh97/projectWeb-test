"use client"

import FlipCard from "./FlipCard"

const services = [
  {
    title: "Landing Page",
    price: 50000,
    description: "Página moderna para tu negocio",
    image: "/landing.jpg",
  },
  {
    title: "Web App",
    price: 120000,
    description: "Sistema completo con backend",
    image: "/webapp.jpg",
  },
  {
    title: "Automatización",
    price: 80000,
    description: "Optimización de procesos",
    image: "/automatizacion.jpg",
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 px-6">
      <h2 className="text-3xl font-bold text-center mb-12">
        Servicios
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {services.map((service, i) => (
          <FlipCard key={i} service={service} />
        ))}
      </div>
    </section>
  )
}