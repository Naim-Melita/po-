"use client"

import Image from "next/image"
import Link from "next/link"
import { Instagram, Trophy, Medal, Star, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

export function AboutSection() {
  return (
    <section id="nosotros" className="bg-po-cream py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block mb-6">
            <div className="flex items-center justify-center gap-2 px-4 py-2 bg-po-violet rounded-full animate-bounce-subtle">
              <Heart className="h-4 w-4 text-white fill-white" />
              <span className="text-sm font-bold text-white uppercase tracking-wider">
                Nuestra Historia
              </span>
              <Heart className="h-4 w-4 text-white fill-white" />
            </div>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-po-black mb-6 text-balance">
            De Las Flores para toda Argentina
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
          {/* Illustration Image */}
          <div className="relative animate-slide-in-left">
            {/* Main Illustration */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/imagen-CQGQzvs61b6eWwSDaU7bVIQySIkPTn.png"
                alt="Pala y Flor - Los creadores de PO! Alfajores"
                width={600}
                height={750}
                className="object-cover w-full h-full"
              />
            </div>
            
            {/* Award Badge - Floating */}
            <div className="absolute -bottom-4 -right-4 md:bottom-8 md:-right-8 bg-po-yellow p-4 md:p-6 rounded-2xl shadow-xl animate-float z-10">
              <div className="flex items-center gap-3">
                <div className="bg-po-violet rounded-full p-2 md:p-3">
                  <Trophy className="h-6 w-6 md:h-8 md:w-8 text-white" />
                </div>
                <div>
                  <p className="text-xs md:text-sm font-bold text-po-black/60 uppercase">Festival del Alfajor</p>
                  <p className="text-lg md:text-xl font-black text-po-black">2do Puesto</p>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-16 h-16 md:w-24 md:h-24 bg-po-violet/20 rounded-full animate-pulse-slow" />
            <div className="absolute top-1/2 -right-2 w-8 h-8 md:w-12 md:h-12 bg-po-yellow/40 rounded-full animate-bounce-slow" />
          </div>

          {/* Text Content */}
          <div className="animate-slide-in-right">
            <h3 className="text-2xl md:text-3xl font-black text-po-black mb-6">
              Somos Pala y Flor, emprendedores con pasion por el dulce de leche
            </h3>
            <div className="space-y-4 text-po-black/70 leading-relaxed">
              <p>
                Somos un emprendimiento familiar de <strong className="text-po-black">Las Flores, Buenos Aires</strong>, 
                donde cada alfajor se hace con las manos y el corazon.
              </p>
              <p>
                Nuestra receta es simple: <strong className="text-po-black">mucho dulce de leche, 
                ingredientes de primera calidad y el amor de siempre</strong>. 
                Cada alfajor que hacemos lleva ese carino que solo lo artesanal puede dar.
              </p>
              <p>
                Lo que empezo como un sueno hoy llega a hogares de todo el pais, 
                llevando el sabor autentico argentino a cada rincon.
              </p>
            </div>

            {/* Award Highlight */}
            <div className="my-8 p-6 bg-gradient-to-r from-po-yellow to-po-yellow/80 rounded-2xl border-2 border-po-violet/20 animate-shimmer">
              <div className="flex items-start gap-4">
                <div className="bg-po-violet rounded-full p-3 shrink-0">
                  <Medal className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="font-black text-po-black text-lg mb-1">
                    2do Puesto - 4ta Fiesta del Alfajor
                  </h4>
                  <p className="text-po-black/70 text-sm">
                    San Antonio de Areco, 2026. Compitiendo entre mas de <strong>70 emprendimientos</strong> de todo el pais 
                    en una cata a ciegas con jurados expertos, influencers alfajoreros y pasteleros.
                  </p>
                </div>
              </div>
            </div>

            {/* Values */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-po-yellow p-4 rounded-2xl transform hover:scale-105 transition-transform duration-300 hover:shadow-lg">
                <Star className="h-5 w-5 text-po-violet mb-2" />
                <h4 className="font-black text-po-black">100% Artesanal</h4>
                <p className="text-sm text-po-black/70">Hecho a mano con amor</p>
              </div>
              <div className="bg-po-violet p-4 rounded-2xl transform hover:scale-105 transition-transform duration-300 hover:shadow-lg">
                <Heart className="h-5 w-5 text-white mb-2" />
                <h4 className="font-black text-white">Dulce de Leche Real</h4>
                <p className="text-sm text-white/80">Sin conservantes</p>
              </div>
              <div className="bg-po-violet p-4 rounded-2xl transform hover:scale-105 transition-transform duration-300 hover:shadow-lg">
                <Trophy className="h-5 w-5 text-white mb-2" />
                <h4 className="font-black text-white">Premiados</h4>
                <p className="text-sm text-white/80">Reconocidos nacionalmente</p>
              </div>
              <div className="bg-po-yellow p-4 rounded-2xl transform hover:scale-105 transition-transform duration-300 hover:shadow-lg">
                <Star className="h-5 w-5 text-po-violet mb-2" />
                <h4 className="font-black text-po-black">Envios a Todo el Pais</h4>
                <p className="text-sm text-po-black/70">Llegamos a tu puerta</p>
              </div>
            </div>

            {/* Instagram CTA */}
            <Button 
              asChild
              size="lg" 
              className="bg-po-black hover:bg-po-black/90 text-white font-bold rounded-full group"
            >
              <Link href="https://instagram.com/po_alfajores" target="_blank" rel="noopener noreferrer">
                <Instagram className="h-5 w-5 mr-2 group-hover:animate-wiggle" />
                Seguinos en Instagram
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
