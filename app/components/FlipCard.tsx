"use client"

import { useCart } from "@/app/context/CartContext"

type Service = {
  title: string
  description: string
  image: string
  price: number
}

export default function FlipCard({ service }: { service: Service }) {
  const { addItem } = useCart()

  return (
    <div className="group [perspective:1000px]">
      
      <div className="relative h-64 w-full transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.6)]">

        {/* FRONT */}
        <div className="absolute inset-0 [backface-visibility:hidden] rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-b from-white/5 to-transparent">

          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-4">
            <h3 className="text-lg font-semibold">
              {service.title}
            </h3>
          </div>

        </div>

        {/* BACK */}
        <div className="absolute inset-0 [transform:rotateY(180deg)] [backface-visibility:hidden] bg-[#111111] rounded-2xl border border-white/10 p-5 flex flex-col justify-between backdrop-blur-xl">

          {/* 🔝 INFO */}
          <div>
            <h3 className="text-lg font-semibold mb-2">
              {service.title}
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed">
              {service.description}
            </p>
          </div>

          {/* 🔥 PRECIO + BOTÓN */}
          <div className="mt-4 flex flex-col">

            <p className="text-2xl font-bold text-white mb-2">
              ${service.price}
            </p>

            <button
              onClick={() => {
                addItem({
                  title: service.title,
                  price: service.price,
                });
                alert("Agregado al carrito ✅");
              }}
              
              className="
                w-full
                text-sm
                bg-gradient-to-r from-blue-500 to-purple-500
                text-white
                px-4 py-2
                rounded-lg
                hover:scale-105
                hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]
                transition
              "
            >
              Agregar al carrito
            </button>

          </div>

        </div>

      </div>
    </div>
  )
}