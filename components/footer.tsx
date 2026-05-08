"use client"

import Link from "next/link"
import { Instagram, MessageCircle, Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-po-black text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <div className="bg-po-yellow rounded-full px-4 py-1 inline-block">
                <span className="text-3xl font-black text-po-black">
                  PO!
                </span>
              </div>
            </Link>
            <p className="text-white/70 max-w-md mb-6">
              Alfajores 100% artesanales de Las Flores, Buenos Aires. 
              Mucho dulce de leche, mucho amor. Envios a todo el pais.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://instagram.com/po_alfajores" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-po-violet rounded-full flex items-center justify-center hover:bg-po-violet-light transition-colors"
              >
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </a>
              <a 
                href="https://wa.me/5492244000000" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center hover:bg-green-700 transition-colors"
              >
                <MessageCircle className="h-5 w-5" />
                <span className="sr-only">WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-black text-white mb-4">
              Navegacion
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="#productos" className="text-white/70 hover:text-po-yellow transition-colors">
                  Productos
                </Link>
              </li>
              <li>
                <Link href="#nosotros" className="text-white/70 hover:text-po-yellow transition-colors">
                  Nosotros
                </Link>
              </li>
              <li>
                <Link href="#pedidos" className="text-white/70 hover:text-po-yellow transition-colors">
                  Hacer Pedido
                </Link>
              </li>
              <li>
                <Link href="#contacto" className="text-white/70 hover:text-po-yellow transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-black text-white mb-4">
              Contacto
            </h4>
            <ul className="space-y-2 text-white/70">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-po-yellow rounded-full"></span>
                Las Flores, Buenos Aires
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-po-violet rounded-full"></span>
                WhatsApp disponible
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-po-yellow rounded-full"></span>
                @po_alfajores
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-po-violet rounded-full"></span>
                Envios a todo el pais
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-sm">
            &copy; {new Date().getFullYear()} PO! Alfajores Artesanales. Todos los derechos reservados.
          </p>
          <p className="text-white/60 text-sm flex items-center gap-1">
            Hecho con <Heart className="h-4 w-4 text-po-violet fill-po-violet" /> en Las Flores
          </p>
        </div>
      </div>
    </footer>
  )
}
