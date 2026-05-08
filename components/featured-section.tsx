"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShoppingBag, Gift } from "lucide-react"

export function FeaturedSection() {
  return (
    <section className="bg-po-black py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Featured Product 1 - Left */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <div className="order-2 md:order-1">
            <span className="text-po-violet-light font-bold text-sm uppercase tracking-wider">
              La joya de la corona
            </span>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mt-3 mb-6">
              Caja de Oro
            </h3>
            <p className="text-white/70 text-lg mb-6 leading-relaxed">
              Combinacion perfecta de nuestros mejores alfajores. El regalo ideal 
              que siempre sorprende. Caja premium con 12 unidades surtidas de 
              nuestras variedades mas pedidas.
            </p>
            <ul className="text-white/70 mb-8 space-y-2">
              <li className="flex items-center gap-2">
                <span className="text-po-yellow font-bold">+</span> 4 Clasicos
              </li>
              <li className="flex items-center gap-2">
                <span className="text-po-yellow font-bold">+</span> 4 Fruta Blanco
              </li>
              <li className="flex items-center gap-2">
                <span className="text-po-yellow font-bold">+</span> 4 Brownie Power
              </li>
            </ul>
            <div className="flex items-center gap-4">
              <span className="text-3xl font-black text-po-yellow">
                $10.200
              </span>
              <span className="text-white/40 line-through">
                $12.000
              </span>
            </div>
            <Button 
              asChild
              size="lg" 
              className="mt-6 bg-po-violet hover:bg-po-violet-light text-white font-black px-8 rounded-full"
            >
              <Link href="#pedidos">
                <Gift className="h-5 w-5 mr-2" />
                Pedir Caja de Oro
              </Link>
            </Button>
          </div>
          <div className="order-1 md:order-2 relative">
            <div className="relative aspect-square max-w-md mx-auto">
              <Image
                src="/images/caja-alfajores.jpg"
                alt="Caja de Oro - 12 alfajores surtidos"
                fill
                className="object-cover rounded-3xl shadow-2xl"
              />
              <div className="absolute -top-4 -right-4 bg-po-yellow text-po-black px-4 py-2 rounded-full font-black text-sm shadow-lg">
                -15% OFF
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-white/10">
          <div className="text-center">
            <span className="block text-4xl md:text-5xl font-black text-po-yellow">
              5800+
            </span>
            <span className="text-white/60 text-sm md:text-base">
              Seguidores en Instagram
            </span>
          </div>
          <div className="text-center">
            <span className="block text-4xl md:text-5xl font-black text-po-violet-light">
              100%
            </span>
            <span className="text-white/60 text-sm md:text-base">
              Artesanal
            </span>
          </div>
          <div className="text-center">
            <span className="block text-4xl md:text-5xl font-black text-po-yellow">
              1000+
            </span>
            <span className="text-white/60 text-sm md:text-base">
              Pedidos Entregados
            </span>
          </div>
          <div className="text-center">
            <span className="block text-4xl md:text-5xl font-black text-po-violet-light">
              5.0
            </span>
            <span className="text-white/60 text-sm md:text-base">
              Calificacion Promedio
            </span>
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="mt-20">
        <svg 
          viewBox="0 0 1440 120" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path 
            d="M0,64L60,58.7C120,53,240,43,360,48C480,53,600,75,720,80C840,85,960,75,1080,64C1200,53,1320,43,1380,37.3L1440,32L1440,120L1380,120C1320,120,1200,120,1080,120C960,120,840,120,720,120C600,120,480,120,360,120C240,120,120,120,60,120L0,120Z" 
            fill="#faf9f7"
          />
        </svg>
      </div>
    </section>
  )
}
