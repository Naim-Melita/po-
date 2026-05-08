"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Maria G.",
    location: "CABA",
    text: "Los mejores alfajores que probe en mi vida. El dulce de leche es increible, se nota que es casero. Ya hice 3 pedidos!",
    rating: 5,
  },
  {
    id: 2,
    name: "Lucas P.",
    location: "Cordoba",
    text: "Llegaron perfectos a Cordoba. El brownie power es adictivo, no puedo parar de pedirlos. Excelente atencion.",
    rating: 5,
  },
  {
    id: 3,
    name: "Florencia R.",
    location: "Rosario",
    text: "Los pedi para un regalo y fue un exito total. La caja de oro es hermosa y los alfajores riquisimos. 100% recomendado.",
    rating: 5,
  },
  {
    id: 4,
    name: "Martin S.",
    location: "Mar del Plata",
    text: "Soy muy exigente con los alfajores y estos superaron mis expectativas. El relleno es generoso de verdad.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="bg-po-violet py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-po-yellow font-bold text-sm uppercase tracking-wider">
            Lo que dicen nuestros clientes
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white mt-3 mb-4 text-balance">
            Mas de 1000 hogares felices
          </h2>
          <p className="text-white/80 text-lg max-w-xl mx-auto">
            No lo decimos nosotros, lo dicen quienes ya probaron nuestros alfajores.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial) => (
            <Card 
              key={testimonial.id} 
              className="bg-white/10 backdrop-blur-sm border-white/20 rounded-3xl"
            >
              <CardContent className="p-6">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-po-yellow text-po-yellow" />
                  ))}
                </div>
                
                {/* Quote */}
                <p className="text-white/90 text-sm leading-relaxed mb-4">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                
                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-po-yellow flex items-center justify-center">
                    <span className="text-po-black font-black">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-bold text-white text-sm">
                      {testimonial.name}
                    </p>
                    <p className="text-white/60 text-xs">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Instagram Feed CTA */}
        <div className="text-center mt-12">
          <p className="text-white/70 mb-4">
            Mira mas resenas y fotos en nuestro Instagram
          </p>
          <a 
            href="https://instagram.com/po_alfajores" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-po-yellow hover:text-po-yellow/80 font-bold transition-colors"
          >
            @po_alfajores
          </a>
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
            d="M0,32L60,42.7C120,53,240,75,360,74.7C480,75,600,53,720,48C840,43,960,53,1080,58.7C1200,64,1320,64,1380,64L1440,64L1440,120L1380,120C1320,120,1200,120,1080,120C960,120,840,120,720,120C600,120,480,120,360,120C240,120,120,120,60,120L0,120Z" 
            fill="#f5d000"
          />
        </svg>
      </div>
    </section>
  )
}
