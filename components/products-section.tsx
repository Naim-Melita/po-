"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingBag, Star } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Clasico",
    description: "El sabor de siempre. Bano de chocolate con leche y relleno generoso de dulce de leche artesanal.",
    price: 850,
    image: "/images/alfajor-clasico.jpg",
    badge: "Mas Vendido",
    rating: 5,
  },
  {
    id: 2,
    name: "Fruta Blanco",
    description: "Delicado bano de chocolate blanco con un toque frutal unico. Perfecto para los amantes de lo dulce.",
    price: 950,
    image: "/images/alfajor-blanco.jpg",
    badge: "Nuevo",
    rating: 5,
  },
  {
    id: 3,
    name: "Brownie Power",
    description: "Para los chocolateros. Masa de brownie intenso con doble dulce de leche y cobertura oscura.",
    price: 1100,
    image: "/images/alfajor-brownie.jpg",
    badge: "Premium",
    rating: 5,
  },
]

export function ProductsSection() {
  return (
    <section id="productos" className="bg-po-yellow py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-po-violet font-bold text-sm uppercase tracking-wider">
            Nuestros Productos
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-po-black mt-3 mb-4 text-balance">
            Descubri nuestros sabores
          </h2>
          <p className="text-po-black/70 text-lg max-w-2xl mx-auto">
            Cada alfajor es una obra de arte hecha con los mejores ingredientes 
            y el carino de siempre.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {products.map((product) => (
            <Card 
              key={product.id} 
              className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 bg-white rounded-3xl animate-scale-in"
              style={{ animationDelay: `${product.id * 0.1}s` }}
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {product.badge && (
                  <Badge className="absolute top-4 right-4 bg-po-violet text-white font-bold rounded-full">
                    {product.badge}
                  </Badge>
                )}
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(product.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-po-yellow text-po-yellow" />
                  ))}
                </div>
                <h3 className="text-xl font-black text-po-black mb-2">
                  {product.name}
                </h3>
                <p className="text-po-black/60 text-sm mb-4 line-clamp-2">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black text-po-violet">
                    ${product.price.toLocaleString('es-AR')}
                  </span>
                  <Button 
                    size="sm" 
                    className="bg-po-black hover:bg-po-black/90 text-white font-bold rounded-full"
                  >
                    <ShoppingBag className="h-4 w-4 mr-1" />
                    Pedir
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button 
            asChild 
            variant="outline" 
            size="lg"
            className="border-2 border-po-black text-po-black hover:bg-po-black hover:text-white font-bold px-8 rounded-full"
          >
            <Link href="#pedidos">
              Ver Todos los Productos
            </Link>
          </Button>
        </div>
      </div>

      {/* Wave divider to next section */}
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
            fill="#1a1a1f"
          />
        </svg>
      </div>
    </section>
  )
}
