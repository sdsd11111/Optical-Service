import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Wrench, Clock, Award, DollarSign, MessageCircle } from "lucide-react"

export default function ReparacionArmazonesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/Images/Servicios/Reparacion de Armazones/Hero.jpg" 
            alt="Servicio de reparación de armazones"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12 text-white">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 drop-shadow-lg">
              Reparación de Armazones Profesional
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-4xl mx-auto leading-relaxed drop-shadow-sm px-4 sm:px-0">
              <span className="hidden sm:inline">
                ¿Tus gafas necesitan reparación? Nuestro servicio experto las dejará como nuevas. Reemplazo de piezas, ajustes de precisión y más. Confía en nuestros especialistas.
              </span>
              <span className="sm:hidden">
                Reparación profesional de gafas. Dejamos tus lentes como nuevos.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Nuestros Servicios de Reparación</h2>
            <p className="text-lg text-gray-600">Soluciones profesionales para todos los tipos de daños</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Wrench className="h-8 w-8 text-blue-700" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Reparación de Roturas</h3>
                <p className="text-gray-600">Soldadura y reemplazo de piezas dañadas</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-blue-700" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Ajuste Personalizado</h3>
                <p className="text-gray-600">Calibración perfecta para tu comodidad</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-blue-700" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Cambio de Piezas</h3>
                <p className="text-gray-600">Reemplazo de tornillos, plaquetas y bisagras</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="h-8 w-8 text-blue-700" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Precios Justos</h3>
                <p className="text-gray-600">Costos accesibles para mantener tus gafas</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Common Repairs */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Reparaciones Más Comunes</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Armazones Rotos</h3>
              <p className="text-gray-600 mb-4">Soldadura profesional de armazones metálicos y plásticos</p>
              <ul className="text-gray-600 space-y-2">
                <li>• Roturas en el puente nasal</li>
                <li>• Patillas quebradas</li>
                <li>• Fracturas en el marco</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Ajustes y Calibración</h3>
              <p className="text-gray-600 mb-4">Ajustes precisos para máximo confort</p>
              <ul className="text-gray-600 space-y-2">
                <li>• Ajuste de plaquetas nasales</li>
                <li>• Calibración de patillas</li>
                <li>• Nivelación del armazón</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Reemplazo de Componentes</h3>
              <p className="text-gray-600 mb-4">Cambio de piezas desgastadas o perdidas</p>
              <ul className="text-gray-600 space-y-2">
                <li>• Tornillos y tuercas</li>
                <li>• Plaquetas nasales</li>
                <li>• Bisagras y resortes</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Mantenimiento Preventivo</h3>
              <p className="text-gray-600 mb-4">Cuidado regular para prolongar la vida útil</p>
              <ul className="text-gray-600 space-y-2">
                <li>• Limpieza profunda</li>
                <li>• Lubricación de bisagras</li>
                <li>• Revisión general</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Repara tus Gafas Hoy</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            No dejes que unas gafas rotas arruinen tu día. Nuestros expertos las dejarán como nuevas.
          </p>
          <a href="https://wa.me/593963410409" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white">
              <MessageCircle className="mr-2 h-5 w-5" /> Solicitar Reparación
            </Button>
          </a>
        </div>
      </section>
    </div>
  )
}
