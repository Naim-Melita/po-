"use client"

import Link from "next/link"
import { Instagram, MessageCircle, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ContactSection() {
  return (
    <section id="contacto" className="bg-secondary py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Section Header */}
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            ¿Tenés dudas?
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Contactanos
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-12">
            Estamos para ayudarte. Escribinos por WhatsApp o Instagram y te respondemos lo antes posible.
          </p>

          {/* Contact Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {/* WhatsApp */}
            <div className="bg-card p-6 rounded-2xl shadow-lg">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-bold text-foreground mb-2">WhatsApp</h3>
              <p className="text-muted-foreground text-sm mb-4">
                La forma más rápida de contactarnos
              </p>
              <Button 
                asChild
                className="w-full bg-green-600 hover:bg-green-700 text-white rounded-full"
              >
                <a href="https://wa.me/5492244000000" target="_blank" rel="noopener noreferrer">
                  Enviar Mensaje
                </a>
              </Button>
            </div>

            {/* Instagram */}
            <div className="bg-card p-6 rounded-2xl shadow-lg">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Instagram className="h-6 w-6 text-pink-600" />
              </div>
              <h3 className="font-bold text-foreground mb-2">Instagram</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Seguinos y escribinos por DM
              </p>
              <Button 
                asChild
                variant="outline"
                className="w-full border-pink-300 text-pink-600 hover:bg-pink-50 rounded-full"
              >
                <a href="https://instagram.com/po_alfajores" target="_blank" rel="noopener noreferrer">
                  @po_alfajores
                </a>
              </Button>
            </div>

            {/* Location */}
            <div className="bg-card p-6 rounded-2xl shadow-lg">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">Ubicación</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Las Flores, Buenos Aires
              </p>
              <p className="text-sm text-muted-foreground">
                Envíos a todo el país 🇦🇷
              </p>
            </div>
          </div>

          {/* Hours */}
          <div className="inline-flex items-center gap-2 bg-muted px-6 py-3 rounded-full">
            <Clock className="h-5 w-5 text-accent" />
            <span className="text-foreground font-medium">
              Atención: Lunes a Sábados de 9 a 20hs
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
