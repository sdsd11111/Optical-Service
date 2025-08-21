import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Users, MapPin, MessageCircle, Zap, Award, Heart } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Fondo del héroe */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/Images/Inicio/Background Hero Inicio.jpg" 
            alt="Fondo de la sección principal"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 text-white">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 sm:mb-6 drop-shadow-lg">Tu Visión Clara, Nuestra Prioridad</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-4xl mx-auto leading-relaxed drop-shadow-sm">
            <span className="hidden sm:inline">
              Tu visión es nuestra prioridad. Ofrecemos tecnología avanzada y atención personalizada para cuidar de tus ojos. Descubre nuestra selección de lentes y armazones de alta calidad.
            </span>
            <span className="sm:hidden">
              Cuidamos de tu visión con tecnología y atención experta. Lentes y armazones de calidad.
            </span>
          </p>
          <div className="mt-6 sm:mt-8">
            <a href="https://wa.me/593963410409" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-blue-700 hover:bg-blue-800 text-white px-6 sm:px-8 py-3">
                <MessageCircle className="mr-2 h-5 w-5" /> Contáctanos
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Lo Más Nuevo y Popular</h2>
            <p className="text-lg text-gray-600">Descubre lo que está transformando la visión de nuestros clientes.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-full h-48 bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                  <img
                    src="/Images/Inicio/1.jpg"
                    alt="Armazón Elegance"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <CardTitle className="text-blue-700">Armazón Moderno "Elegance"</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Un diseño vanguardista con materiales ultraligeros que ofrecen un confort duradero sin sacrificar el
                  estilo. ¡Perfecto para tu día a día!
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-full h-48 bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                  <img
                    src="/Images/Inicio/2.jpg"
                    alt="Lunas BlueProtect"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <CardTitle className="text-blue-700">Lunas BlueProtect</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  La solución definitiva contra el cansancio visual. Estas lunas filtran la dañina luz azul emitida por
                  pantallas, protegiendo tus ojos mientras trabajas o disfrutas de tus dispositivos.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-full h-48 bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                  <img
                    src="/Images/Inicio/3.jpg"
                    alt="Lentes de Contacto"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <CardTitle className="text-blue-700">Lentes de Contacto Confort Total</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Diseñados para una máxima comodidad y una visión nítida desde el amanecer hasta el anochecer. Olvídate
                  de la sequedad y vive con libertad.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Lo Que Dicen Nuestros Clientes</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-white">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Users className="h-6 w-6 text-blue-700" />
                  </div>
                  <div>
                    <p className="text-gray-600 mb-4">
                      "¡La atención de Optical Service es inmejorable! Me ayudaron a encontrar unas lunas con la
                      graduación exacta y unos armazones que se adaptan perfectamente a mi rostro. ¡100% recomendados!"
                    </p>
                    <p className="font-semibold text-gray-800">- María G.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Shield className="h-6 w-6 text-blue-700" />
                  </div>
                  <div>
                    <p className="text-gray-600 mb-4">
                      "Mi vista cansada era un problema, pero las lunas con filtro azul de Optical Service realmente han
                      hecho la diferencia. Ahora paso horas frente a la computadora sin molestias. ¡Gracias por el
                      excelente servicio!"
                    </p>
                    <p className="font-semibold text-gray-800">- Carlos R.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ¿Por Qué Elegirnos? */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">La Calidad que Tus Ojos Merecen</h2>
            <p className="text-lg text-gray-600 mb-12">En Optical Service, nos distinguimos por tres pilares:</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Zap className="h-8 w-8 text-blue-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Tecnología Avanzada</h3>
                <p className="text-gray-600">Equipos de última generación para diagnósticos precisos.</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Award className="h-8 w-8 text-blue-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Productos de Primera</h3>
                <p className="text-gray-600">Solo trabajamos con lunas y armazones de marcas líderes.</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="h-8 w-8 text-blue-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Atención Personalizada</h3>
                <p className="text-gray-600">Un equipo de expertos a tu servicio, listos para guiarte en cada paso.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ¡Visítanos y Transforma tu Visión! */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Más que un Examen, una Experiencia</h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              Te invitamos a nuestra óptica en Loja, donde cada detalle está pensado para tu comodidad y salud visual.
              Ven a probar nuestros armazones y consulta por las lunas que mejor se adapten a tu estilo de vida.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="h-full">
              <div className="h-full rounded-lg overflow-hidden shadow-lg">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.8677000000003!2d-99.16558288509388!3d19.42699958689342!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1ff2b5f5c5e5d%3A0xf8a0a0a0a0a0a0a0!2sTu%20Direcci%C3%B3n!5e0!3m2!1ses-419!2smx!4v1620000000000!5m2!1ses-419!2smx&markers=color:red%7C19.427000,-99.163394"
                  width="100%" 
                  height="100%" 
                  style={{ minHeight: '400px', border: 0 }} 
                  allowFullScreen 
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación de la óptica"
                ></iframe>
              </div>
            </div>
            <div>
              <Card className="bg-white">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <MapPin className="h-8 w-8 text-blue-700" />
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">Nuestra Ubicación</h3>
                      <p className="text-gray-600">Loja, Ecuador</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-6">
                    Visítanos en nuestras modernas instalaciones, equipadas con la última tecnología para brindarte el
                    mejor servicio de salud visual.
                  </p>
                  <Button className="bg-blue-700 hover:bg-blue-800 text-white w-full">
                    <MapPin className="h-4 w-4 mr-2" />
                    Ver Ubicación en Google Maps
                  </Button>
                </CardContent>
              </Card>
            </div>

          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Estamos Aquí para Ayudarte</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            ¿Listo para ver el mundo con claridad? Visita nuestra óptica para un examen visual completo o simplemente
            explora nuestro catálogo en línea. Si tienes alguna pregunta sobre nuestras lunas o armazones, ¡estamos aquí
            para ayudarte! Contáctanos ahora por WhatsApp y recibe atención personalizada.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white">
              <MessageCircle className="h-5 w-5 mr-2" />
              Contactar por WhatsApp
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-blue-700 text-blue-700 hover:bg-blue-50 bg-transparent"
            >
              <MapPin className="h-5 w-5 mr-2" />
              Visitar Nuestra Óptica
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
