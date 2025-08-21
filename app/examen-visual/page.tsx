import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Eye, Stethoscope, Award, Clock, MessageCircle } from "lucide-react"

export default function ExamenVisualPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/Images/Servicios/Examen visual/Hero.jpg" 
            alt="Examen visual profesional"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12 text-white">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 drop-shadow-lg">
              Cuidado Profesional para tus Ojos
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-4xl mx-auto leading-relaxed drop-shadow-sm px-4 sm:px-0">
              <span className="hidden sm:inline">
                Exámenes visuales completos con tecnología avanzada. Detectamos y prevenimos problemas oculares a tiempo. Tu visión clara es nuestro compromiso.
              </span>
              <span className="sm:hidden">
                Exámenes completos con tecnología de punta. Cuidamos de tu visión.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Eye className="h-8 w-8 text-blue-700" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Tecnología Avanzada</h3>
                <p className="text-gray-600">Equipos de última generación para diagnósticos precisos</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Stethoscope className="h-8 w-8 text-blue-700" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Evaluación Completa</h3>
                <p className="text-gray-600">Revisión integral de la salud ocular</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-blue-700" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Profesionales Expertos</h3>
                <p className="text-gray-600">Optometristas certificados y especializados</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-blue-700" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Detección Temprana</h3>
                <p className="text-gray-600">Identificación oportuna de problemas visuales</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Agenda tu Examen Visual Hoy</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            No esperes más para cuidar tu salud visual. Nuestros expertos están listos para brindarte la mejor atención.
          </p>
          <a href="https://wa.me/593963410409" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white">
              <MessageCircle className="mr-2 h-5 w-5" /> Agendar Cita por WhatsApp
            </Button>
          </a>
        </div>
      </section>
    </div>
  )
}
