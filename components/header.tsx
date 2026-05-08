"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Instagram, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-po-black/95 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-po-yellow rounded-full px-3 py-1">
              <span className="text-2xl md:text-3xl font-black text-po-black tracking-tight">
                PO!
              </span>
            </div>
            <span className="hidden sm:block text-sm text-white/80">
              Alfajores Artesanales
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#productos" className="text-white/90 hover:text-po-yellow transition-colors font-medium">
              Productos
            </Link>
            <Link href="#nosotros" className="text-white/90 hover:text-po-yellow transition-colors font-medium">
              Nosotros
            </Link>
            <Link href="#contacto" className="text-white/90 hover:text-po-yellow transition-colors font-medium">
              Contacto
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link 
              href="https://instagram.com/po_alfajores" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/90 hover:text-po-violet-light transition-colors"
            >
              <Instagram className="h-5 w-5" />
              <span className="sr-only">Instagram</span>
            </Link>
            <Button 
              asChild 
              className="bg-po-violet hover:bg-po-violet-light text-white font-bold rounded-full"
            >
              <Link href="#pedidos">
                <ShoppingBag className="h-4 w-4 mr-2" />
                Hacer Pedido
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/20">
            <nav className="flex flex-col gap-4">
              <Link 
                href="#productos" 
                onClick={() => setIsMenuOpen(false)}
                className="text-white/90 hover:text-po-yellow transition-colors font-medium py-2"
              >
                Productos
              </Link>
              <Link 
                href="#nosotros" 
                onClick={() => setIsMenuOpen(false)}
                className="text-white/90 hover:text-po-yellow transition-colors font-medium py-2"
              >
                Nosotros
              </Link>
              <Link 
                href="#contacto" 
                onClick={() => setIsMenuOpen(false)}
                className="text-white/90 hover:text-po-yellow transition-colors font-medium py-2"
              >
                Contacto
              </Link>
              <div className="flex items-center gap-4 pt-4 border-t border-white/20">
                <Link 
                  href="https://instagram.com/po_alfajores" 
                  target="_blank" 
                  rel="noopener noreferrer"
className="text-white/90 hover:text-po-violet-light transition-colors"
                >
                  <Instagram className="h-5 w-5" />
                </Link>
                <Button 
                  asChild 
                  className="bg-po-pink hover:bg-po-magenta text-white font-bold flex-1 rounded-full"
                >
                  <Link href="#pedidos">
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Hacer Pedido
                  </Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
