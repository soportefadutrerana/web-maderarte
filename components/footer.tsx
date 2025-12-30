import Link from 'next/link'
import Image from 'next/image'
import { Phone, Mail, MapPin } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#2a2520] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="relative w-48 h-12 mb-4">
              <Image
                src="https://cdn.abacus.ai/images/6b4cfd87-376d-4c89-9ad2-c02e2381441a.png"
                alt="Maderarte Utrera"
                fill
                className="object-contain brightness-0 invert"
              />
            </div>
            <p className="text-sm text-gray-300 mt-4">
              La madera bien trabajada se nota el primer día y se agradece muchos años.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Enlaces</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-accent transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/servicios" className="text-gray-300 hover:text-accent transition-colors">
                  Servicios
                </Link>
              </li>
              <li>
                <Link href="/galeria" className="text-gray-300 hover:text-accent transition-colors">
                  Galería
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="text-gray-300 hover:text-accent transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300 text-sm">Utrera, Sevilla</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-2 flex-shrink-0" />
                <a href="tel:+34600000000" className="text-gray-300 hover:text-accent transition-colors text-sm">
                  600 000 000
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-2 flex-shrink-0" />
                <a href="mailto:info@maderarte-utrera.com" className="text-gray-300 hover:text-accent transition-colors text-sm">
                  info@maderarte-utrera.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-400">
            © {currentYear} Maderarte Utrera S.L. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
