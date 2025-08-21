import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Eye, Heart, Zap, Shield, MessageCircle } from "lucide-react"

export default function LentesContactoPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/Images/Servicios/Lentes de Contacto/Hero.jpg" 
            alt="Lentes de contacto profesionales"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12 text-white">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 drop-shadow-lg">
              Lentes de Contacto a tu Medida
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-4xl mx-auto leading-relaxed drop-shadow-sm px-4 sm:px-0">
              <span className="hidden sm:inline">
                Descubre la comodidad de los lentes de contacto. Nuestros expertos te asesorarán para encontrar la opción perfecta que se adapte a tu estilo de vida y necesidades visuales.
              </span>
              <span className="sm:hidden">
                Lentes de contacto cómodos y personalizados. Adaptación profesional.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Types of Lenses */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Tipos de Lentes de Contacto</h2>
            <p className="text-lg text-gray-600">Encuentra el tipo perfecto para tu estilo de vida</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Eye className="h-8 w-8 text-blue-700" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Lentes Diarios</h3>
                <p className="text-gray-600">Máxima higiene y comodidad para uso diario</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-blue-700" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Lentes Mensuales</h3>
                <p className="text-gray-600">Económicos y duraderos para uso prolongado</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-8 w-8 text-blue-700" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Lentes Tóricos</h3>
                <p className="text-gray-600">Especiales para corrección de astigmatismo</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-blue-700" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Lentes Multifocales</h3>
                <p className="text-gray-600">Solución completa para presbicia</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Nuestro Proceso de Adaptación</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-700 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Evaluación Inicial</h3>
              <p className="text-gray-600">Examen completo de tus ojos y necesidades visuales</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-blue-700 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Selección de Lentes</h3>
              <p className="text-gray-600">Te ayudamos a elegir el tipo ideal para tu estilo de vida</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-blue-700 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Capacitación y Seguimiento</h3>
              <p className="text-gray-600">Aprende el uso correcto y recibe seguimiento personalizado</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Comienza tu Adaptación Hoy</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Experimenta la libertad de los lentes de contacto con la guía de nuestros expertos.
          </p>
          <a href="https://wa.me/593963410409" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white">
              <MessageCircle className="mr-2 h-5 w-5" /> Consultar por WhatsApp
            </Button>
          </a>
        </div>
      </section>
    </div>
  )
}
