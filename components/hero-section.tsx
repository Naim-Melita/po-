"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronDown, ShoppingBag } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-po-black">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-alfajores.jpg"
          alt="Alfajores artesanales PO!"
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-po-black/80 via-po-black/60 to-po-black/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center pt-20">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-block mb-6 px-4 py-2 bg-po-violet rounded-full animate-bounce-subtle">
            <span className="text-sm font-bold text-white">
              Las Flores, Buenos Aires
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight text-balance animate-fade-in">
            Alfajores con{" "}
            <span className="text-po-yellow">mucho dulce de leche</span>{" "}
            y mucho amor
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl lg:text-2xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed text-pretty animate-fade-in" style={{ animationDelay: '0.2s' }}>
            {"100% artesanales, hechos a mano en Las Flores. Envios a todo el pais."}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <Button 
              asChild 
              size="lg" 
              className="bg-po-yellow hover:bg-po-yellow/90 text-po-black font-black text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <Link href="#pedidos">
                <ShoppingBag className="h-5 w-5 mr-2" />
                Hacer mi Pedido
              </Link>
            </Button>
            <Button 
              asChild 
              variant="outline" 
              size="lg" 
              className="bg-transparent border-2 border-po-violet text-po-violet hover:bg-po-violet hover:text-white font-bold text-lg px-8 py-6 rounded-full"
            >
              <Link href="#productos">
                Ver Productos
              </Link>
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 flex flex-wrap justify-center gap-6 md:gap-12 text-white/70">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-po-yellow rounded-full"></span>
              <span className="text-sm md:text-base font-medium">100% Artesanal</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-po-violet rounded-full"></span>
              <span className="text-sm md:text-base font-medium">Hecho con Amor</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-po-yellow rounded-full"></span>
              <span className="text-sm md:text-base font-medium">Envios a Todo el Pais</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <Link href="#productos" className="text-white/50 hover:text-po-yellow transition-colors">
          <ChevronDown className="h-8 w-8" />
          <span className="sr-only">Scroll down</span>
        </Link>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg 
          viewBox="0 0 1440 120" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path 
            d="M0,64L60,58.7C120,53,240,43,360,48C480,53,600,75,720,80C840,85,960,75,1080,64C1200,53,1320,43,1380,37.3L1440,32L1440,120L1380,120C1320,120,1200,120,1080,120C960,120,840,120,720,120C600,120,480,120,360,120C240,120,120,120,60,120L0,120Z" 
            fill="#f5d000"
          />
        </svg>
      </div>
    </section>
  )
}
