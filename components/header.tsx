"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronDown, Eye, MessageCircle, Menu, X } from "lucide-react"

export default function Header() {
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Eye className="h-8 w-8 text-blue-700" />
            <span className="text-xl font-bold text-gray-800">Optical Service</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-blue-700 font-medium">
              Inicio
            </Link>

            <div
              className="relative group"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button className="flex items-center space-x-1 text-gray-700 hover:text-blue-700 font-medium">
                <span>Servicios</span>
                <ChevronDown className="h-4 w-4" />
              </button>

              <div
                className={`absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border transition-all duration-200 ${isServicesOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
              >
                <Link
                  href="/examen-visual"
                  className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-700 border-b"
                >
                  Examen Visual
                </Link>
                <Link
                  href="/lentes-de-contacto"
                  className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-700 border-b"
                >
                  Adaptación de Lentes de Contacto
                </Link>
                <Link
                  href="/reparacion-armazones"
                  className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-700"
                >
                  Reparación de Armazones
                </Link>
              </div>
            </div>

            <Link href="/productos" className="text-gray-700 hover:text-blue-700 font-medium">
              Productos
            </Link>
          </nav>

          {/* WhatsApp Button - Hidden on mobile */}
          <Button className="hidden md:flex bg-green-500 hover:bg-green-600 text-white">
            <MessageCircle className="h-4 w-4 mr-2" />
            Contáctanos por WhatsApp
          </Button>

          {/* Mobile menu button */}
          <button className="md:hidden p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                href="/"
                className="block px-3 py-2 text-gray-700 hover:text-blue-700 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Inicio
              </Link>

              <div className="px-3 py-2">
                <button
                  className="flex items-center justify-between w-full text-gray-700 hover:text-blue-700 font-medium"
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                >
                  <span>Servicios</span>
                  <ChevronDown className={`h-4 w-4 transition-transform ${isServicesOpen ? "rotate-180" : ""}`} />
                </button>

                {isServicesOpen && (
                  <div className="mt-2 pl-4 space-y-1">
                    <Link
                      href="/examen-visual"
                      className="block py-2 text-sm text-gray-600 hover:text-blue-700"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Examen Visual
                    </Link>
                    <Link
                      href="/lentes-de-contacto"
                      className="block py-2 text-sm text-gray-600 hover:text-blue-700"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Adaptación de Lentes de Contacto
                    </Link>
                    <Link
                      href="/reparacion-armazones"
                      className="block py-2 text-sm text-gray-600 hover:text-blue-700"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Reparación de Armazones
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/productos"
                className="block px-3 py-2 text-gray-700 hover:text-blue-700 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Productos
              </Link>

              <div className="px-3 py-2">
                <Button className="w-full bg-green-500 hover:bg-green-600 text-white">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Contáctanos por WhatsApp
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
