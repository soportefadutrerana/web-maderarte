'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Link from 'next/link'
import Image from 'next/image'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { DoorOpen, Box, Wrench, CheckCircle, Phone, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: DoorOpen,
    title: 'Puertas de Madera',
    description: 'Puertas de paso, blindadas, lacadas y especiales. Desde 350€',
    image: 'https://cdn.abacus.ai/images/278deb02-57a5-41a9-ae9a-7c6f511fdd97.png'
  },
  {
    icon: Box,
    title: 'Armarios a Medida',
    description: 'Frentes, interiores personalizados y vestidores completos. Desde 1.200€',
    image: 'https://cdn.abacus.ai/images/cea69fe1-3d0b-4d54-a766-792df39678d4.png'
  },
  {
    icon: Wrench,
    title: 'Mobiliario Personalizado',
    description: 'Cocinas, muebles de salón, baños y oficinas. Desde 2.000€',
    image: 'https://cdn.abacus.ai/images/19c212a3-7406-4aaa-ab72-ef8b8b1e258b.png'
  }
]

const features = [
  { text: 'Presupuesto cerrado' },
  { text: 'Plazos claros' },
  { text: 'Acabado profesional' },
  { text: 'Garantía real' }
]

export default function HomePage() {
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [servicesRef, servicesInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [featuresRef, featuresInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [ctaRef, ctaInView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <div className="min-h-screen">
      <Header />

      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#2a2520] via-[#3d3226] to-[#5d4e37] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6">
              Carpintería de Madera
              <br />
              <span className="text-accent">a Medida</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-4 max-w-3xl mx-auto">
              Especialistas en puertas, armarios y mobiliario personalizado
            </p>
            <p className="text-lg text-gray-300 mb-12 italic max-w-2xl mx-auto">
              La madera bien trabajada se nota el primer día y se agradece muchos años.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-foreground hover:text-foreground">
                <Link href="/contacto">
                  Solicitar Presupuesto
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white/20">
                <Link href="/galeria">Ver Trabajos Realizados</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section ref={servicesRef} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={servicesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
              Nuestros Servicios
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Trabajos bien ejecutados con presupuesto cerrado y plazos claros
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services?.map((service, index) => {
              const Icon = service?.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={servicesInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <Link href="/servicios" className="block group">
                    <div className="bg-secondary rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                      <div className="relative aspect-[4/3] bg-muted">
                        <Image
                          src={service?.image ?? ''}
                          alt={service?.title ?? ''}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-6">
                        <div className="flex items-center mb-3">
                          {Icon && <Icon className="w-6 h-6 text-accent mr-2" />}
                          <h3 className="text-xl font-bold text-primary">{service?.title ?? ''}</h3>
                        </div>
                        <p className="text-muted-foreground">{service?.description ?? ''}</p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link href="/servicios">Ver Todos los Servicios</Link>
            </Button>
          </div>
        </div>
      </section>

      <section ref={featuresRef} className="py-20 bg-gradient-to-br from-secondary to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={featuresInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
              Por Qué Elegirnos
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Competimos por <span className="font-bold text-primary">calidad</span>, personalización y cumplimiento
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features?.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={featuresInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-md text-center"
              >
                <CheckCircle className="w-12 h-12 text-accent mx-auto mb-4" />
                <p className="text-lg font-semibold text-primary">{feature?.text ?? ''}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section ref={ctaRef} className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
              ¿Tienes un Proyecto en Mente?
            </h2>
            <p className="text-xl mb-8 text-gray-200">
              Contáctanos para un presupuesto sin compromiso
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-foreground hover:text-foreground">
                <Link href="/contacto">
                  Solicitar Presupuesto
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-white text-primary hover:bg-white/90">
                <a href="tel:+34600000000">
                  <Phone className="mr-2 w-5 h-5" />
                  600 000 000
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
