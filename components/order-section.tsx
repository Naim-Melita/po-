"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageCircle, Send, CheckCircle } from "lucide-react"

export function OrderSection() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle')
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    localidad: '',
    pedido: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormState('submitting')
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Generate WhatsApp message
    const message = `Hola! Me gustaria hacer un pedido

*Nombre:* ${formData.nombre}
*Telefono:* ${formData.telefono}
*Localidad:* ${formData.localidad}

*Pedido:*
${formData.pedido}`
    
    const whatsappUrl = `https://wa.me/5492244000000?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
    
    setFormState('success')
    
    // Reset after 3 seconds
    setTimeout(() => {
      setFormState('idle')
      setFormData({ nombre: '', telefono: '', localidad: '', pedido: '' })
    }, 3000)
  }

  return (
    <section id="pedidos" className="bg-po-yellow py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="text-po-violet font-bold text-sm uppercase tracking-wider">
              Hace tu pedido!
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-po-black mt-3 mb-4 text-balance">
              Queres probar nuestros alfajores?
            </h2>
            <p className="text-po-black/70 text-lg max-w-xl mx-auto">
              Completa el formulario y te contactamos por WhatsApp para confirmar tu pedido. 
              Envios a todo el pais.
            </p>
          </div>

          {/* Form Card */}
          <Card className="border-0 shadow-2xl rounded-3xl overflow-hidden">
            <CardHeader className="bg-po-black text-white">
              <CardTitle className="text-2xl flex items-center gap-3 font-black">
                <MessageCircle className="h-6 w-6" />
                Formulario de Pedido
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 md:p-8 bg-white">
              {formState === 'success' ? (
                <div className="text-center py-12">
                  <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-black text-po-black mb-2">
                    Pedido Enviado!
                  </h3>
                  <p className="text-po-black/70">
                    Te redirigimos a WhatsApp para confirmar tu pedido.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="nombre" className="text-po-black font-bold">
                        Nombre Completo *
                      </Label>
                      <Input
                        id="nombre"
                        placeholder="Tu nombre"
                        value={formData.nombre}
                        onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                        required
                        className="border-po-black/20 focus:border-po-violet rounded-xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="telefono" className="text-po-black font-bold">
                        Telefono / WhatsApp *
                      </Label>
                      <Input
                        id="telefono"
                        type="tel"
                        placeholder="Tu numero de WhatsApp"
                        value={formData.telefono}
                        onChange={(e) => setFormData({...formData, telefono: e.target.value})}
                        required
                        className="border-po-black/20 focus:border-po-violet rounded-xl"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="localidad" className="text-po-black font-bold">
                      Ciudad / Localidad *
                    </Label>
                    <Input
                      id="localidad"
                      placeholder="Ej: Las Flores, Buenos Aires"
                      value={formData.localidad}
                      onChange={(e) => setFormData({...formData, localidad: e.target.value})}
                      required
                      className="border-po-black/20 focus:border-po-violet rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="pedido" className="text-po-black font-bold">
                      Que queres pedir? *
                    </Label>
                    <Textarea
                      id="pedido"
                      placeholder="Ej: 6 alfajores clasicos, 6 brownie power, 1 caja de oro..."
                      value={formData.pedido}
                      onChange={(e) => setFormData({...formData, pedido: e.target.value})}
                      required
                      rows={4}
                      className="border-po-black/20 focus:border-po-violet resize-none rounded-xl"
                    />
                  </div>

                  {/* Price Guide */}
                  <div className="bg-po-yellow/20 rounded-2xl p-4">
                    <p className="text-sm font-bold text-po-black mb-2">Precios de referencia:</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-po-black/70">
                      <span>Clasico: $850</span>
                      <span>Fruta Blanco: $950</span>
                      <span>Brownie: $1.100</span>
                      <span>Caja de Oro: $10.200</span>
                    </div>
                  </div>

                  <Button 
                    type="submit"
                    size="lg"
                    disabled={formState === 'submitting'}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-black text-lg py-6 rounded-full shadow-lg"
                  >
                    {formState === 'submitting' ? (
                      <>Enviando...</>
                    ) : (
                      <>
                        <Send className="h-5 w-5 mr-2" />
                        Enviar Pedido por WhatsApp
                      </>
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Alternative Contact */}
          <div className="text-center mt-8">
            <p className="text-po-black/70 mb-4">
              Preferis contactarnos directamente?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                asChild
                variant="outline"
                className="border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white rounded-full font-bold"
              >
                <a href="https://wa.me/5492244000000" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  WhatsApp Directo
                </a>
              </Button>
              <Button 
                asChild
                variant="outline"
                className="border-2 border-po-violet text-po-violet hover:bg-po-violet hover:text-white rounded-full font-bold"
              >
                <a href="https://instagram.com/po_alfajores" target="_blank" rel="noopener noreferrer">
                  DM en Instagram
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
