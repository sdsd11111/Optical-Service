"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

// Tipos de categorías
type Categoria = 'todos' | 'armazones' | 'lunas' | 'contacto' | 'ofertas' | 'accesorios';

// Tipos de productos para TypeScript
type TipoProducto = 'armazon' | 'lente_oftalmico' | 'lente_contacto' | 'accesorio';

interface Especificaciones {
  material?: string;
  color?: string[];
  marca?: string;
  garantia?: string;
  tipoLente?: string;
  proteccionUV?: boolean;
  antireflejante?: boolean;
  polarizado?: boolean;
  indiceRefraccion?: string;
  duracion?: string;
  contenido?: string | string[];
  recomendaciones?: string[];
  dimensiones?: string;
  tipo?: string;
}

interface Producto {
  id: number;
  nombre: string;
  precio: string;
  imagen: string;
  categoria: Categoria[];
  tipo: TipoProducto;
  oferta?: boolean;
  descripcion: string;
  especificaciones: Especificaciones;
  codigo: string;
}

const productos: Producto[] = [
  { 
    id: 1, 
    nombre: "Armazón Classic Gold", 
    precio: "$1,499", 
    imagen: "/Images/Productos/1.jpg", 
    categoria: ['armazones'],
    tipo: 'armazon',
    oferta: true,
    descripcion: "Elegante armazón dorado con diseño clásico que nunca pasa de moda.",
    codigo: "ARM-001",
    especificaciones: {
      material: "Acetato de celulosa",
      color: ["Dorado", "Negro mate"],
      marca: "OptiStyle",
      garantia: "1 año",
      recomendaciones: [
        "Limpiar con paño de microfibra",
        "Evitar contacto con perfumes y químicos"
      ]
    }
  },
  { 
    id: 2, 
    nombre: "Lunas Antirreflex HD", 
    precio: "$129.99", 
    imagen: "/Images/Productos/2.jpg", 
    categoria: ['lunas'], 
    tipo: 'lente_oftalmico',
    oferta: true,
    codigo: "LUN-AR-201",
    descripcion: "Lentes con tratamiento antirreflejante premium que mejora la claridad visual y reduce la fatiga ocular.",
    especificaciones: {
      tipoLente: "Monofocal",
      proteccionUV: true,
      antireflejante: true,
      indiceRefraccion: "1.60",
      garantia: "2 años",
      recomendaciones: ["Limpie con solución especial para lentes", "Evite rayaduras"]
    }
  },
  { 
    id: 3, 
    nombre: "Lentes de Contacto Daily", 
    precio: "$34.99", 
    imagen: "/Images/Productos/3.jpg", 
    categoria: ['contacto'],
    tipo: 'lente_contacto',
    codigo: "LC-DLY-401",
    descripcion: "Lentes de contacto desechables diarios para una visión clara y cómoda todo el día.",
    especificaciones: {
      tipoLente: "Hidrogel de silicona",
      duracion: "Uso diario (30 pares)",
      contenido: "Paquete con 30 lentes (15 pares)",
      recomendaciones: ["No dormir con los lentes puestos", "Seguir las indicaciones del especialista"]
    }
  },
  { 
    id: 4, 
    nombre: "Armazón Modern Black", 
    precio: "$1,299", 
    imagen: "/Images/Productos/4.jpg", 
    categoria: ['armazones'],
    tipo: 'armazon',
    oferta: false,
    codigo: "ARM-002",
    descripcion: "Diseño moderno y minimalista en color negro para un look sofisticado.",
    especificaciones: {
      material: "Acetato de celulosa",
      color: ["Negro"],
      marca: "OptiStyle",
      garantia: "1 año",
      recomendaciones: ["Evitar caídas", "Limpiar con paño de microfibra"]
    }
  },
  { 
    id: 5, 
    nombre: "Lunas Fotocromáticas", 
    precio: "$1,899", 
    imagen: "/Images/Productos/5.jpg", 
    categoria: ['lunas'],
    tipo: 'lente_oftalmico',
    oferta: true,
    codigo: "LUN-FT-501",
    descripcion: "Lentes que se oscurecen con la luz solar, ideales para interiores y exteriores.",
    especificaciones: {
      tipoLente: "Fotocromático",
      proteccionUV: true,
      antireflejante: true,
      indiceRefraccion: "1.67",
      garantia: "2 años"
    }
  },
  { 
    id: 6, 
    nombre: "Lentes de Contacto Mensuales", 
    precio: "$49.99", 
    imagen: "/Images/Productos/6.jpg", 
    categoria: ['contacto'],
    tipo: 'lente_contacto',
    codigo: "LC-MEN-601",
    descripcion: "Lentes de contacto mensuales para una visión cómoda y clara durante todo el mes.",
    especificaciones: {
      tipoLente: "Hidrogel de silicona",
      duracion: "Uso mensual (6 lentes)",
      contenido: "Paquete con 6 lentes (3 pares)",
      recomendaciones: ["Solución de limpieza diaria", "No exceder el tiempo de uso"]
    }
  },
  { 
    id: 7, 
    nombre: "Estuche para Lentes Premium", 
    precio: "$29.99", 
    imagen: "/Images/Productos/7.jpg", 
    categoria: ['accesorios'],
    tipo: 'accesorio',
    oferta: false,
    codigo: "ACC-EST-701",
    descripcion: "Estuche rígido para proteger tus lentes de golpes y rayaduras.",
    especificaciones: {
      material: "Poliuretano",
      color: ["Negro", "Azul marino", "Rojo"],
      dimensiones: "16 x 7 x 4 cm"
    }
  },
  { 
    id: 8, 
    nombre: "Paño de Microfibra", 
    precio: "$9.99", 
    imagen: "/Images/Productos/8.jpg", 
    categoria: ['accesorios'],
    tipo: 'accesorio',
    oferta: true,
    codigo: "ACC-PAN-801",
    descripcion: "Paño de microfibra suave para limpiar tus lentes sin rayarlos.",
    especificaciones: {
      material: "Microfibra premium",
      contenido: "Paquete con 2 paños",
      recomendaciones: ["Lavar a mano con agua fría", "No usar suavizantes"]
    }
  },
  { 
    id: 9, 
    nombre: "Armazón Vintage", 
    precio: "$1,799", 
    imagen: "/Images/Productos/9.jpg", 
    categoria: ['armazones'],
    tipo: 'armazon',
    oferta: false,
    codigo: "ARM-003",
    descripcion: "Estilo retro con un toque moderno, perfecto para destacar tu personalidad.",
    especificaciones: {
      material: "Acetato italiano",
      color: ["Tortuga", "Negro mate", "Rojo vino"],
      marca: "VintageOptics",
      garantia: "1 año"
    }
  },
  { 
    id: 10, 
    nombre: "Lunas Blue Light", 
    precio: "$1,599", 
    imagen: "/Images/Productos/10.jpg", 
    categoria: ['lunas'],
    tipo: 'lente_oftalmico',
    oferta: true,
    codigo: "LUN-BL-1001",
    descripcion: "Protección contra la luz azul de pantallas digitales, ideal para usuarios frecuentes de dispositivos.",
    especificaciones: {
      tipoLente: "Protección luz azul",
      proteccionUV: true,
      antireflejante: true,
      indiceRefraccion: "1.59",
      garantia: "2 años"
    }
  },
  { 
    id: 11, 
    nombre: "Solución Multiusos", 
    precio: "$14.99", 
    imagen: "/Images/Productos/11.jpg", 
    categoria: ['accesorios'],
    tipo: 'accesorio',
    oferta: false,
    codigo: "ACC-SOL-1101",
    descripcion: "Solución limpiadora multiusos para lentes de contacto y oftálmicos.",
    especificaciones: {
      contenido: "Botella de 360ml",
      recomendaciones: ["No ingerir", "Mantener fuera del alcance de los niños"]
    }
  },
  { 
    id: 12, 
    nombre: "Armazón Deportivo", 
    precio: "$2,199", 
    imagen: "/Images/Productos/12.jpg", 
    categoria: ['armazones'],
    tipo: 'armazon',
    oferta: true,
    codigo: "ARM-004",
    descripcion: "Diseño ergonómico y resistente para actividades deportivas intensas.",
    especificaciones: {
      material: "TR90 (policarbonato flexible)",
      color: ["Negro/Rojo", "Azul/Negro", "Negro"],
      marca: "SportVision",
      garantia: "2 años"
    }
  },
  { 
    id: 13, 
    nombre: "Lunas Transitions", 
    precio: "$2,499", 
    imagen: "/Images/Productos/13.jpg", 
    categoria: ['lunas'],
    tipo: 'lente_oftalmico',
    oferta: false,
    codigo: "LUN-TR-1301",
    descripcion: "La mejor tecnología fotocromática para una transición rápida y protección UV completa.",
    especificaciones: {
      tipoLente: "Fotocromático de transición",
      proteccionUV: true,
      antireflejante: true,
      indiceRefraccion: "1.67",
      garantia: "2 años"
    }
  },
  { 
    id: 14, 
    nombre: "Gotas Humectantes", 
    precio: "$12.99", 
    imagen: "/Images/Productos/14.jpg", 
    categoria: ['accesorios'],
    tipo: 'accesorio',
    oferta: true,
    codigo: "ACC-GOT-1401",
    descripcion: "Solución humectante para aliviar la sequedad ocular, ideal para usuarios de lentes de contacto.",
    especificaciones: {
      contenido: "Frasco de 15ml",
      recomendaciones: ["No usar con lentes puestos", "Consultar al especialista en caso de irritación"]
    }
  },
  { 
    id: 15, 
    nombre: "Armazón Elegance", 
    precio: "$1,999", 
    imagen: "/Images/Productos/15.jpg", 
    categoria: ['armazones'],
    tipo: 'armazon',
    oferta: false,
    codigo: "ARM-005",
    descripcion: "Diseño sofisticado con detalles metálicos para un look elegante y profesional.",
    especificaciones: {
      material: "Acetato italiano con detalles metálicos",
      color: ["Negro/Dorado", "Tortuga/Dorado", "Azul marino/Dorado"],
      marca: "LuxuryOptics",
      garantia: "1 año"
    }
  },
  { 
    id: 16, 
    nombre: "Lunas Ocupacionales", 
    precio: "$1,799", 
    imagen: "/Images/Productos/16.jpg", 
    categoria: ['lunas'],
    tipo: 'lente_oftalmico',
    oferta: true,
    codigo: "LUN-OC-1601",
    descripcion: "Diseñadas para trabajos que requieren visión a diferentes distancias, ideales para oficina.",
    especificaciones: {
      tipoLente: "Ocupacional (oficina)",
      proteccionUV: true,
      antireflejante: true,
      indiceRefraccion: "1.60",
      garantia: "2 años"
    }
  },
  { 
    id: 17, 
    nombre: "Limpia Lentes en Spray", 
    precio: "$8.99", 
    imagen: "/Images/Productos/17.jpg", 
    categoria: ['accesorios'],
    tipo: 'accesorio',
    oferta: false,
    codigo: "ACC-SPR-1701",
    descripcion: "Solución limpiadora en spray para una limpieza rápida y efectiva de tus lentes.",
    especificaciones: {
      contenido: "Botella de 100ml",
      recomendaciones: ["Rociar sobre la superficie y secar con paño de microfibra"]
    }
  },
  { 
    id: 18, 
    nombre: "Armazón Junior", 
    precio: "$999", 
    imagen: "/Images/Productos/18.jpg", 
    categoria: ['armazones'],
    tipo: 'armazon',
    oferta: true,
    codigo: "ARM-006",
    descripcion: "Diseño resistente y cómodo especialmente creado para los más pequeños de la casa.",
    especificaciones: {
      material: "Silicona hipoalergénica",
      color: ["Azul", "Rosa", "Verde", "Rojo"],
      marca: "KidsVision",
      garantia: "1 año"
    }
  },
  { 
    id: 19, 
    nombre: "Lunas Progressivas", 
    precio: "$2,999", 
    imagen: "/Images/Productos/19.jpg", 
    categoria: ['lunas'],
    tipo: 'lente_oftalmico',
    oferta: false,
    codigo: "LUN-PR-1901",
    descripcion: "Solución todo en uno para visión de lejos, intermedia y de cerca con transición suave.",
    especificaciones: {
      tipoLente: "Progresivo digital",
      proteccionUV: true,
      antireflejante: true,
      indiceRefraccion: "1.67",
      garantia: "2 años"
    }
  },
  { 
    id: 20, 
    nombre: "Kit de Limpieza Completo", 
    precio: "$24.99", 
    imagen: "/Images/Productos/20.jpg", 
    categoria: ['accesorios'],
    tipo: 'accesorio',
    oferta: true,
    codigo: "ACC-KIT-2001",
    descripcion: "Todo lo que necesitas para el cuidado diario de tus lentes en un práctico estuche.",
    especificaciones: {
      contenido: [
        "Paño de microfibra",
        "Limpia lentes en spray 50ml",
        "Toallitas limpiadoras (10 unidades)",
        "Estuche de viaje"
      ]
    }
  },
  // Product data ends here
];

// Componente de Modal para Detalles del Producto
const ModalDetalles = ({ producto, onClose }: { producto: Producto | null, onClose: () => void }) => {
  if (!producto) return null;

  const mensajeWhatsApp = `Hola, estoy interesado en el producto: ${producto.nombre} (Código: ${producto.codigo}). ¿Podrían ayudarme con más información?`;
  const urlWhatsApp = `https://wa.me/1234567890?text=${encodeURIComponent(mensajeWhatsApp)}`;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-2xl font-bold text-gray-800">{producto.nombre}</h3>
            <button 
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
              aria-label="Cerrar modal"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-lg overflow-hidden">
              <img 
                src={producto.imagen} 
                alt={producto.nombre}
                className="w-full h-auto object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = '/placeholder.svg';
                }}
              />
            </div>
            
            <div>
              <div className="mb-6">
                <h4 className="font-semibold text-lg mb-3 text-gray-800 border-b pb-2">Descripción</h4>
                <p className="text-gray-700">{producto.descripcion}</p>
              </div>
              
              <div className="mb-6">
                <h4 className="font-semibold text-lg mb-3 text-gray-800 border-b pb-2">Especificaciones Técnicas</h4>
                <ul className="space-y-2 text-sm">
                  {producto.especificaciones.material && (
                    <li className="flex justify-between">
                      <span className="text-gray-600">Material:</span>
                      <span className="font-medium">{producto.especificaciones.material}</span>
                    </li>
                  )}
                  {producto.especificaciones.color && (
                    <li className="flex justify-between">
                      <span className="text-gray-600">Colores:</span>
                      <span className="font-medium">{Array.isArray(producto.especificaciones.color) ? producto.especificaciones.color.join(', ') : producto.especificaciones.color}</span>
                    </li>
                  )}
                  {producto.especificaciones.marca && (
                    <li className="flex justify-between">
                      <span className="text-gray-600">Marca:</span>
                      <span className="font-medium">{producto.especificaciones.marca}</span>
                    </li>
                  )}
                  {producto.especificaciones.garantia && (
                    <li className="flex justify-between">
                      <span className="text-gray-600">Garantía:</span>
                      <span className="font-medium">{producto.especificaciones.garantia}</span>
                    </li>
                  )}
                  {producto.especificaciones.tipoLente && (
                    <li className="flex justify-between">
                      <span className="text-gray-600">Tipo de lente:</span>
                      <span className="font-medium">{producto.especificaciones.tipoLente}</span>
                    </li>
                  )}
                  {producto.especificaciones.proteccionUV !== undefined && (
                    <li className="flex justify-between">
                      <span className="text-gray-600">Protección UV:</span>
                      <span className="font-medium">{producto.especificaciones.proteccionUV ? 'Sí' : 'No'}</span>
                    </li>
                  )}
                </ul>
              </div>
              
              {producto.especificaciones.recomendaciones && producto.especificaciones.recomendaciones.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-semibold text-lg mb-3 text-gray-800 border-b pb-2">Recomendaciones</h4>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
                    {producto.especificaciones.recomendaciones.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
              
              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <a
                  href={urlWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-6 rounded-lg text-center transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.498 14.382l-1.106-.903c-.625-.51-1.383-.771-2.15-.771-1.264 0-2.3 1.027-2.3 2.3 0 .766.26 1.524.77 2.15l.903 1.105c.51.625 1.384.77 2.15.77 1.264 0 2.3-1.028 2.3-2.3 0-.766-.26-1.524-.77-2.15zM12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12c0 1.8.476 3.485 1.307 4.94L2 22l5.06-1.307A9.954 9.954 0 0012 22z" />
                  </svg>
                  Reservar por WhatsApp
                </a>
                <button
                  onClick={onClose}
                  className="flex-1 border border-gray-300 text-gray-700 font-medium py-3 px-6 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Seguir viendo
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Componente de pestaña
const Tab = ({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) => (
  <button
    onClick={onClick}
    className={`px-6 py-3 font-medium text-sm md:text-base transition-colors duration-200 ${
      active 
        ? 'border-b-2 border-blue-600 text-blue-600 font-semibold' 
        : 'text-gray-600 hover:text-blue-600 hover:border-b-2 hover:border-gray-200'
    }`}
  >
    {children}
  </button>
);

export default function ProductosPage() {
  const [categoriaActiva, setCategoriaActiva] = useState<Categoria>('todos');
  const [productoSeleccionado, setProductoSeleccionado] = useState<Producto | null>(null);

  // Filtrar productos según la categoría activa
  const productosFiltrados = (() => {
    if (categoriaActiva === 'todos') return productos;
    if (categoriaActiva === 'ofertas') return productos.filter(p => p.oferta);
    return productos.filter(p => p.categoria.includes(categoriaActiva));
  })();

  // Función para abrir el modal con el producto seleccionado
  const abrirModal = (producto: Producto) => {
    setProductoSeleccionado(producto);
    // Bloquear el scroll del body cuando el modal está abierto
    document.body.style.overflow = 'hidden';
  };

  // Función para cerrar el modal
  const cerrarModal = () => {
    setProductoSeleccionado(null);
    // Restaurar el scroll del body
    document.body.style.overflow = 'auto';
  };

  // Cerrar el modal al presionar Escape
  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        cerrarModal();
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [cerrarModal]);

  // Asegurarse de que solo mostramos 20 productos
  const productosMostrados = productosFiltrados.slice(0, 20);

  return (
    <div className="min-h-screen">
      {/* Modal de Detalles */}
      <ModalDetalles 
        producto={productoSeleccionado} 
        onClose={cerrarModal} 
      />
      {/* Hero Section */}
      <section className="relative pt-32 pb-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="/Images/Productos/Hero.jpg" 
            alt="Nuestro Catálogo de Productos"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 drop-shadow-lg">Productos de Calidad para tu Visión</h1>
          <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-4xl mx-auto leading-relaxed drop-shadow-sm px-4 sm:px-0">
            <span className="hidden sm:inline">
              Descubre nuestra selección de productos ópticos: armazones de diseño, lentes de contacto y accesorios. Todo lo que necesitas para una visión clara y un estilo único.
            </span>
            <span className="sm:hidden">
              Armazones, lentes y accesorios de calidad para tu visión.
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

      {/* Pestañas de Categorías */}
      <div className="sticky top-0 z-10 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center md:justify-start space-x-1 overflow-x-auto py-2 hide-scrollbar">
            <Tab active={categoriaActiva === 'todos'} onClick={() => setCategoriaActiva('todos')}>
              Todos los Productos
            </Tab>
            <Tab active={categoriaActiva === 'armazones'} onClick={() => setCategoriaActiva('armazones')}>
              Armazones
            </Tab>
            <Tab active={categoriaActiva === 'lunas'} onClick={() => setCategoriaActiva('lunas')}>
              Lunas
            </Tab>
            <Tab active={categoriaActiva === 'contacto'} onClick={() => setCategoriaActiva('contacto')}>
              Lentes de Contacto
            </Tab>
            <Tab active={categoriaActiva === 'ofertas'} onClick={() => setCategoriaActiva('ofertas')}>
              Ofertas Especiales
            </Tab>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {productosFiltrados.length === 0 ? (
            <div className="text-center py-12">
              <h3 className="text-lg font-medium text-gray-900">No hay productos en esta categoría</h3>
              <p className="mt-2 text-gray-500">Prueba con otra categoría o vuelve más tarde.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {productosFiltrados.slice(0, 20).map((producto) => (
                <Card key={producto.id} className="group hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-blue-100">
                  <CardHeader className="p-4 relative">
                    {producto.oferta && (
                      <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full z-10">
                        ¡Oferta!
                      </span>
                    )}
                    <div className="aspect-square overflow-hidden rounded-lg bg-gray-50">
                      <img
                        src={producto.imagen}
                        alt={producto.nombre}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = '/placeholder.svg';
                        }}
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                    <h3 className="font-medium text-gray-900 mb-1 line-clamp-2 h-12">{producto.nombre}</h3>
                    <p className="text-lg font-bold text-blue-700 mb-3">{producto.precio}</p>
                    <Button 
                      onClick={() => abrirModal(producto)}
                      className="w-full bg-blue-600 hover:bg-blue-700"
                    >
                      Ver detalles
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

// Agregar estilos al head del documento
if (typeof document !== 'undefined') {
  const scrollbarStyles = `
    .hide-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .hide-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  `;
  const styleElement = document.createElement('style');
  styleElement.textContent = scrollbarStyles;
  document.head.appendChild(styleElement);
}
