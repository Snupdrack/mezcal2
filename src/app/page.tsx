'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  MessageCircle,
  Phone,
  MapPin,
  Star,
  ChevronDown,
  Leaf,
  Flame,
  Droplets,
  Wind,
  GlassWater,
  ArrowUp,
  Menu,
  X,
  Package,
  Droplet,
} from 'lucide-react'

/* ─────────────── WhatsApp Config ─────────────── */
const WHATSAPP_NUMBER_1 = '529512012826'
const WHATSAPP_NUMBER_2 = '529516510457'

function openWhatsApp(product?: string) {
  const msg = product
    ? encodeURIComponent(
        `¡Hola! Me interesa el ${product}. ¿Podrían darme más información y precios?`
      )
    : encodeURIComponent(
        '¡Hola! Me interesa sus productos de mezcal. ¿Podrían darme más información?'
      )
  window.open(`https://wa.me/${WHATSAPP_NUMBER_1}?text=${msg}`, '_blank')
}

function openWhatsApp2(product?: string) {
  const msg = product
    ? encodeURIComponent(
        `¡Hola! Me interesa el ${product}. ¿Podrían darme más información y precios?`
      )
    : encodeURIComponent(
        '¡Hola! Me interesa sus productos de mezcal. ¿Podrían darme más información?'
      )
  window.open(`https://wa.me/${WHATSAPP_NUMBER_2}?text=${msg}`, '_blank')
}

/* ─────────────── Product Type ─────────────── */
interface Product {
  id: string
  name: string
  subtitle: string
  description: string
  alcohol: string
  volume: string
  origin: string
  category: string
  image: string
  featured: boolean
  fruit: string | null
  order: number
  active: boolean
}

/* ─────────────── Fetch Products Hook ─────────────── */
function useProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/products?active=true')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const embotellados = products.filter((p) => p.category === 'embotellado' || p.category === 'granel')
  const cremas = products.filter((p) => p.category === 'crema')

  return { products, embotellados, cremas, loading }
}

const PROCESS_STEPS = [
  {
    icon: Leaf,
    title: 'Cosecha',
    description:
      'Seleccionamos maguey Espadín maduro de 8 a 12 años, cultivado en las tierras fértiles de Santana del Río, Oaxaca, garantizando la máxima concentración de azúcares naturales.',
  },
  {
    icon: Flame,
    title: 'Cocción',
    description:
      'Cocido lentamente en hornos cónicos de piedra durante 3 a 5 días, transformando los almidones en azúcares fermentables con el calor ancestral de la tierra.',
  },
  {
    icon: Droplets,
    title: 'Molienda',
    description:
      'Molido con tahona de piedra tirada por caballo, el método tradicional que preserva los sabores auténticos del agave sin alterar su esencia.',
  },
  {
    icon: Wind,
    title: 'Fermentación',
    description:
      'Fermentación natural con levaduras silvestres en tinas de madera, un proceso que puede durar hasta una semana y que otorga carácter único a cada lote.',
  },
  {
    icon: GlassWater,
    title: 'Doble Destilación',
    description:
      'Doble destilación en alambiques de cobre, purificando el mezcal y concentrando sus aromas y sabores para alcanzar la perfección artesanal.',
  },
]

/* ─────────────── Scroll Animation Hook ─────────────── */
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          obs.disconnect()
        }
      },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])

  return { ref, isInView }
}

/* ─────────────── Animated Section Wrapper ─────────────── */
function AnimatedSection({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const { ref, isInView } = useInView()
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

/* ─────────────── Floating WhatsApp Button ─────────────── */
function WhatsAppFloat() {
  return (
    <button
      onClick={() => openWhatsApp()}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-full px-5 py-3.5 shadow-lg whatsapp-pulse transition-all hover:scale-105 group"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="hidden sm:inline font-semibold text-sm">Pedir por WhatsApp</span>
    </button>
  )
}

/* ─────────────── Scroll to Top ─────────────── */
function ScrollTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!show) return null
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 left-6 z-50 bg-[#C9A84C] hover:bg-[#E8D48B] text-black rounded-full p-3 shadow-lg transition-all hover:scale-105"
      aria-label="Volver arriba"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  )
}

/* ─────────────── Navbar ─────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { label: 'Inicio', href: '#hero' },
    { label: 'Embotellados', href: '#embotellados' },
    { label: 'Cremas', href: '#cremas' },
    { label: 'Proceso', href: '#proceso' },
    { label: 'Palenque', href: '#nosotros' },
    { label: 'Contacto', href: '#contacto' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#C9A84C]/20 shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full border-2 border-[#C9A84C] flex items-center justify-center font-serif text-[#C9A84C] text-xl font-bold group-hover:bg-[#C9A84C]/10 transition-colors">
              R
            </div>
            <div className="hidden sm:block">
              <p className="font-serif text-[#C9A84C] text-lg leading-tight tracking-wider">
                MEZCAL ESPADÍN
              </p>
              <p className="text-[#8A8A7A] text-[10px] tracking-[0.3em] uppercase">
                Artesanal de Oaxaca
              </p>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#8A8A7A] hover:text-[#C9A84C] transition-colors text-sm tracking-wider uppercase font-medium"
              >
                {link.label}
              </a>
            ))}
            <Button
              onClick={() => openWhatsApp()}
              className="bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-full px-5 gap-2 text-sm font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              Pedir Ahora
            </Button>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-[#C9A84C] p-2"
            aria-label="Menú"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <div className="md:hidden bg-[#0A0A0A]/98 backdrop-blur-lg border-t border-[#C9A84C]/20 px-4 py-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-[#8A8A7A] hover:text-[#C9A84C] transition-colors text-base tracking-wider uppercase font-medium py-2"
            >
              {link.label}
            </a>
          ))}
          <Button
            onClick={() => {
              setMenuOpen(false)
              openWhatsApp()
            }}
            className="w-full bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-full px-5 gap-2 font-semibold"
          >
            <MessageCircle className="w-4 h-4" />
            Pedir por WhatsApp
          </Button>
        </div>
      )}
    </nav>
  )
}

/* ─────────────── Hero Section ─────────────── */
function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/mezcal-bottle.png"
          alt="Mezcal Espadín Artesanal"
          fill
          sizes="100vw"
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/60 to-[#0A0A0A]" />
      </div>

      {/* Decorative geometric border at top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent z-10" />

      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        <AnimatedSection>
          <Badge
            variant="outline"
            className="border-[#C9A84C]/40 text-[#C9A84C] mb-6 px-4 py-1.5 text-xs tracking-[0.3em] uppercase"
          >
            100% Maguey · Denominación de Origen
          </Badge>
        </AnimatedSection>

        <AnimatedSection delay={200}>
          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold mb-4 gold-shimmer leading-tight">
            MEZCAL
          </h1>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#C9A84C] mb-2 tracking-wider">
            ESPADÍN
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={400}>
          <div className="w-24 h-0.5 bg-[#C9A84C] mx-auto my-6" />
          <p className="text-[#8A8A7A] text-lg sm:text-xl md:text-2xl mb-2 tracking-widest uppercase">
            Mezcal Artesanal
          </p>
          <p className="text-[#8A8A7A]/70 text-base sm:text-lg mb-4">
            Hecho en Santana del Río, Oaxaca, México · 45% Alc. Vol.
          </p>
          <p className="text-[#C9A84C]/80 text-sm sm:text-base mb-8 tracking-wider">
            Mezcal Embotellado · A Granel · Cremas
          </p>
        </AnimatedSection>

        <AnimatedSection delay={600}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              onClick={() => openWhatsApp('Mezcal Espadín')}
              size="lg"
              className="bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-full px-8 py-6 text-lg gap-3 font-semibold shadow-lg shadow-[#25D366]/20"
            >
              <MessageCircle className="w-5 h-5" />
              Pedir por WhatsApp
            </Button>
            <a href="#embotellados">
              <Button
                variant="outline"
                size="lg"
                className="border-[#C9A84C]/50 text-[#C9A84C] hover:bg-[#C9A84C]/10 rounded-full px-8 py-6 text-lg gap-2"
              >
                Ver Catálogo
                <ChevronDown className="w-5 h-5 animate-bounce" />
              </Button>
            </a>
          </div>
        </AnimatedSection>

        {/* Decorative R symbol */}
        <AnimatedSection delay={800}>
          <div className="mt-12 flex items-center justify-center gap-4">
            <div className="w-16 h-0.5 bg-[#C9A84C]/30" />
            <div className="w-12 h-12 rounded-full border-2 border-[#C9A84C]/50 flex items-center justify-center">
              <span className="font-serif text-[#C9A84C] text-2xl font-bold">R</span>
            </div>
            <div className="w-16 h-0.5 bg-[#C9A84C]/30" />
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

/* ─────────────── Product Card Embotellado ─────────────── */
function ProductCardEmbotellado({
  product,
  index,
}: {
  product: Product
  index: number
}) {
  return (
    <AnimatedSection delay={index * 150}>
      <Card className="bg-[#141414] border border-[#C9A84C]/20 rounded-2xl overflow-hidden group hover:border-[#C9A84C]/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(201,168,76,0.1)] gold-glow">
        {/* Product Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-b from-[#1A1A1A] to-[#0F0F0F]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 50vw"
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
          {product.featured && (
            <Badge className="absolute top-4 left-4 bg-[#C9A84C] text-black font-semibold text-xs tracking-wider">
              DESTACADO
            </Badge>
          )}
          <Badge
            variant="outline"
            className="absolute top-4 right-4 border-[#C9A84C]/40 text-[#C9A84C] text-xs"
          >
            {product.category}
          </Badge>
        </div>

        <CardContent className="p-6 space-y-4">
          <div>
            <p className="text-[#8A8A7A] text-xs tracking-[0.2em] uppercase mb-1">
              {product.subtitle}
            </p>
            <h3 className="font-serif text-2xl text-[#C9A84C] group-hover:text-[#E8D48B] transition-colors">
              {product.name}
            </h3>
          </div>

          <p className="text-[#8A8A7A] text-sm leading-relaxed">{product.description}</p>

          <div className="flex items-center gap-4 text-xs text-[#8A8A7A]">
            <div className="flex items-center gap-1.5">
              <GlassWater className="w-3.5 h-3.5 text-[#C9A84C]" />
              {product.alcohol}
            </div>
            <div className="flex items-center gap-1.5">
              <Package className="w-3.5 h-3.5 text-[#C9A84C]" />
              {product.volume}
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C9A84C]" />
              {product.origin}
            </div>
          </div>

          <Button
            onClick={() => openWhatsApp(product.name)}
            className="w-full bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-full gap-2 font-semibold mt-2"
          >
            <MessageCircle className="w-4 h-4" />
            Consultar Precio
          </Button>
        </CardContent>
      </Card>
    </AnimatedSection>
  )
}

/* ─────────────── Product Card Crema ─────────────── */
function ProductCardCrema({
  product,
  index,
}: {
  product: Product
  index: number
}) {
  return (
    <AnimatedSection delay={index * 120}>
      <Card className="bg-[#141414] border border-[#C9A84C]/20 rounded-2xl overflow-hidden group hover:border-[#C9A84C]/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(201,168,76,0.1)]">
        <CardContent className="p-6 space-y-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <Badge
                variant="outline"
                className="border-[#C9A84C]/40 text-[#C9A84C] text-[10px] tracking-wider uppercase mb-2"
              >
                Crema de Mezcal
              </Badge>
              <h3 className="font-serif text-xl sm:text-2xl text-[#C9A84C] group-hover:text-[#E8D48B] transition-colors">
                {product.name}
              </h3>
            </div>
            <div className="w-14 h-14 rounded-xl border border-[#C9A84C]/20 bg-[#C9A84C]/5 flex items-center justify-center flex-shrink-0 ml-3">
              <Droplet className="w-7 h-7 text-[#C9A84C]" />
            </div>
          </div>

          <p className="text-[#8A8A7A] text-sm leading-relaxed">{product.description}</p>

          <div className="flex items-center gap-4 text-xs text-[#8A8A7A]">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C9A84C]" />
              {product.origin}
            </div>
          </div>

          <Button
            onClick={() => openWhatsApp(product.name)}
            className="w-full bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-full gap-2 font-semibold text-sm"
          >
            <MessageCircle className="w-4 h-4" />
            Consultar Precio
          </Button>
        </CardContent>
      </Card>
    </AnimatedSection>
  )
}

/* ─────────────── Embotellados Section ─────────────── */
function EmbotelladosSection({ products }: { products: Product[] }) {
  if (products.length === 0) return null
  return (
    <section id="embotellados" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <AnimatedSection>
        <div className="text-center mb-16">
          <Badge
            variant="outline"
            className="border-[#C9A84C]/40 text-[#C9A84C] mb-4 px-4 py-1 text-xs tracking-[0.3em] uppercase"
          >
            Mezcal Artesanal
          </Badge>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl gold-text mb-4">
            Embotellado y Granel
          </h2>
          <p className="text-[#8A8A7A] max-w-2xl mx-auto text-lg">
            Nuestro mezcal Espadín disponible en presentación embotellada y a granel.
            Cada botella es una expresión de la tierra oaxaqueña, elaborada con métodos
            ancestrales que honran siglos de tradición.
          </p>
        </div>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {products.map((product, i) => (
          <ProductCardEmbotellado key={product.id} product={product} index={i} />
        ))}
      </div>
    </section>
  )
}

/* ─────────────── Cremas Section ─────────────── */
function CremasSection({ products }: { products: Product[] }) {
  if (products.length === 0) return null
  return (
    <section id="cremas" className="py-20 md:py-28 relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/mezcal-served.png"
          alt="Cremas de Mezcal"
          fill
          sizes="100vw"
          className="object-cover"
          quality={80}
        />
        <div className="absolute inset-0 bg-[#0A0A0A]/92" />
      </div>

      <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <AnimatedSection>
          <div className="text-center mb-16">
            <Badge
              variant="outline"
              className="border-[#C9A84C]/40 text-[#C9A84C] mb-4 px-4 py-1 text-xs tracking-[0.3em] uppercase"
            >
              Cremas de Mezcal
            </Badge>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl gold-text mb-4">
              Nuestras Cremas
            </h2>
            <p className="text-[#8A8A7A] max-w-2xl mx-auto text-lg">
              Deliciosas cremas de mezcal artesanal en sabores tropicales y tradicionales
              de Oaxaca. Suaves, cremosas y llenas de sabor, perfectas para cualquier
              ocasión.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((product, i) => (
            <ProductCardCrema key={product.id} product={product} index={i} />
          ))}
        </div>

        {/* CTA cremas */}
        <AnimatedSection delay={300}>
          <div className="mt-12 text-center">
            <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 rounded-2xl border border-[#C9A84C]/20 bg-[#141414]/80 backdrop-blur-sm">
              <p className="text-[#8A8A7A] text-sm sm:text-base">
                ¿Quieres probar todos los sabores? Pregunta por nuestro paquete de cremas.
              </p>
              <Button
                onClick={() => openWhatsApp('Paquete de cremas de mezcal (todos los sabores)')}
                className="bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-full gap-2 font-semibold flex-shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                Pedir Paquete
              </Button>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

/* ─────────────── Process Section ─────────────── */
function ProcessSection() {
  return (
    <section id="proceso" className="py-20 md:py-28 relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/mezcal-process.png"
          alt="Proceso artesanal"
          fill
          sizes="100vw"
          className="object-cover"
          quality={80}
        />
        <div className="absolute inset-0 bg-[#0A0A0A]/90" />
      </div>

      <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <AnimatedSection>
          <div className="text-center mb-16">
            <Badge
              variant="outline"
              className="border-[#C9A84C]/40 text-[#C9A84C] mb-4 px-4 py-1 text-xs tracking-[0.3em] uppercase"
            >
              Tradición Viva
            </Badge>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl gold-text mb-4">
              Nuestro Proceso
            </h2>
            <p className="text-[#8A8A7A] max-w-2xl mx-auto text-lg">
              Cada paso del proceso es un tributo a la tradición mezcalera de Oaxaca,
              transmitida de generación en generación en nuestro palenque de Santana del Río, bajo la guía del maestro mezcalero Carlos Rodríguez.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {PROCESS_STEPS.map((step, i) => (
            <AnimatedSection key={step.title} delay={i * 120}>
              <div className="group text-center p-6 rounded-2xl border border-[#C9A84C]/15 bg-[#0A0A0A]/60 backdrop-blur-sm hover:border-[#C9A84C]/40 transition-all duration-500 hover:bg-[#0A0A0A]/80">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full border border-[#C9A84C]/30 flex items-center justify-center bg-[#C9A84C]/5 group-hover:bg-[#C9A84C]/15 transition-colors">
                  <step.icon className="w-7 h-7 text-[#C9A84C]" />
                </div>
                <div className="text-[#C9A84C] text-xs tracking-[0.2em] uppercase mb-2">
                  Paso {i + 1}
                </div>
                <h3 className="font-serif text-xl text-[#C9A84C] mb-3">{step.title}</h3>
                <p className="text-[#8A8A7A] text-sm leading-relaxed">{step.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────── About Section ─────────────── */
function AboutSection() {
  return (
    <section id="nosotros" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Image */}
        <AnimatedSection>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#C9A84C]/20 gold-glow">
            <Image
              src="/mezcal-agave.png"
              alt="Campos de agave Espadín en Santana del Río, Oaxaca"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              quality={85}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <Badge className="bg-[#C9A84C] text-black font-semibold text-xs tracking-wider">
                DENOMINACIÓN DE ORIGEN PROTEGIDA
              </Badge>
            </div>
          </div>
        </AnimatedSection>

        {/* Text */}
        <div>
          <AnimatedSection>
            <Badge
              variant="outline"
              className="border-[#C9A84C]/40 text-[#C9A84C] mb-4 px-4 py-1 text-xs tracking-[0.3em] uppercase"
            >
              Nuestro Palenque
            </Badge>
            <h2 className="font-serif text-4xl sm:text-5xl gold-text mb-6">
              De Santana del Río para el Mundo
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <p className="text-[#8A8A7A] leading-relaxed mb-4">
              Nuestro palenque se encuentra en Santana del Río, Oaxaca, cuna del mezcal
              artesanal por excelencia. Bajo la guía del maestro mezcalero Carlos Rodríguez,
              cada lote es elaborado con la pasión y el conocimiento que solo la tradición
              heredada puede otorgar. Carlos ha dedicado su vida al arte del mezcal,
              perfeccionando cada etapa del proceso para lograr un espíritu que honra
              siglos de tradición oaxaqueña.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={300}>
            <p className="text-[#8A8A7A] leading-relaxed mb-6">
              En Loma Bonita #16, Colonia Shaguibloo, Mitla, Oaxaca, tenemos nuestro
              punto de venta donde puedes conocer y adquirir directamente nuestro mezcal
              Espadín, así como nuestras cremas artesanales. Te invitamos a visitarnos
              y descubrir el sabor auténtico de Oaxaca.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={400}>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { value: '100%', label: 'Maguey' },
                { value: '45%', label: 'Alc. Vol.' },
                { value: '750ml', label: 'Contenido' },
                { value: 'Santana del Río', label: 'Origen' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-xl border border-[#C9A84C]/15 bg-[#141414] text-center"
                >
                  <p className="font-serif text-2xl text-[#C9A84C]">{stat.value}</p>
                  <p className="text-[#8A8A7A] text-xs tracking-wider uppercase mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={500}>
            <div className="p-5 rounded-xl border border-[#C9A84C]/15 bg-[#141414] mb-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full border border-[#C9A84C]/30 flex items-center justify-center bg-[#C9A84C]/5 flex-shrink-0">
                  <Star className="w-6 h-6 text-[#C9A84C]" />
                </div>
                <div>
                  <p className="font-serif text-lg text-[#C9A84C]">Maestro Mezcalero</p>
                  <p className="text-[#F5F0E1] text-xl font-semibold">Carlos Rodríguez</p>
                  <p className="text-[#8A8A7A] text-sm mt-1">Palenque de Santana del Río, Oaxaca</p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={600}>
            <Button
              onClick={() => openWhatsApp('Información sobre visitas al palenque en Santana del Río')}
              className="bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-full px-8 gap-3 font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              Visitar el Palenque
            </Button>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}

/* ─────────────── Contact Section ─────────────── */
function ContactSection() {
  return (
    <section id="contacto" className="py-20 md:py-28 bg-[#0F0F0F]">
      <div className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
        <AnimatedSection>
          <Badge
            variant="outline"
            className="border-[#C9A84C]/40 text-[#C9A84C] mb-4 px-4 py-1 text-xs tracking-[0.3em] uppercase"
          >
            Contáctanos
          </Badge>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl gold-text mb-4">
            Haz Tu Pedido
          </h2>
          <p className="text-[#8A8A7A] max-w-2xl mx-auto text-lg mb-10">
            Estamos listos para atenderte. Contáctanos por WhatsApp para realizar tu pedido,
            conocer precios o resolver cualquier duda sobre nuestros productos.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={200}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              {
                icon: MessageCircle,
                title: 'WhatsApp 1',
                detail: '951 201 2826',
                action: () => openWhatsApp(),
                actionLabel: 'Enviar Mensaje',
                color: '#25D366',
              },
              {
                icon: MessageCircle,
                title: 'WhatsApp 2',
                detail: '951 651 0457',
                action: () => openWhatsApp2(),
                actionLabel: 'Enviar Mensaje',
                color: '#25D366',
              },
              {
                icon: Phone,
                title: 'Llámanos',
                detail: '951 201 2826',
                action: () => window.open('tel:+529512012826'),
                actionLabel: 'Llamar Ahora',
                color: '#C9A84C',
              },
              {
                icon: MapPin,
                title: 'Visítanos',
                detail: 'Loma Bonita #16, Col. Shaguibloo, Mitla, Oaxaca (Punto de venta)',
                action: () =>
                  window.open(
                    'https://maps.google.com/?q=Loma+Bonita+16+Shaguibloo+Mitla+Oaxaca+Mexico',
                    '_blank'
                  ),
                actionLabel: 'Ver Ubicación',
                color: '#C9A84C',
              },
            ].map((contact) => (
              <div
                key={contact.title}
                className="p-6 rounded-2xl border border-[#C9A84C]/15 bg-[#141414] hover:border-[#C9A84C]/40 transition-all group"
              >
                <div
                  className="w-14 h-14 mx-auto mb-4 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `${contact.color}15` }}
                >
                  <contact.icon
                    className="w-6 h-6"
                    style={{ color: contact.color }}
                  />
                </div>
                <h3 className="font-serif text-xl text-[#C9A84C] mb-1">{contact.title}</h3>
                <p className="text-[#8A8A7A] text-sm mb-4">{contact.detail}</p>
                <Button
                  onClick={contact.action}
                  variant="outline"
                  className="border-[#C9A84C]/30 text-[#C9A84C] hover:bg-[#C9A84C]/10 rounded-full gap-2 text-sm"
                >
                  {contact.actionLabel}
                </Button>
              </div>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={400}>
          <div className="p-8 md:p-12 rounded-2xl border border-[#C9A84C]/20 bg-[#141414] gold-glow">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#C9A84C] mb-3">
              ¿Listo para probar el auténtico sabor de Oaxaca?
            </h3>
            <p className="text-[#8A8A7A] mb-6 max-w-lg mx-auto">
              Mezcal embotellado, a granel y cremas de sabor. Envíos disponibles.
              Consulta precios y disponibilidad directamente por WhatsApp.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                onClick={() => openWhatsApp()}
                size="lg"
                className="bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-full px-10 py-6 text-lg gap-3 font-semibold shadow-lg shadow-[#25D366]/20"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp: 951 201 2826
              </Button>
              <Button
                onClick={() => openWhatsApp2()}
                size="lg"
                variant="outline"
                className="border-[#25D366]/50 text-[#25D366] hover:bg-[#25D366]/10 rounded-full px-10 py-6 text-lg gap-3 font-semibold"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp: 951 651 0457
              </Button>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

/* ─────────────── Footer ─────────────── */
function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-[#C9A84C]/10 py-12 mt-auto">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full border-2 border-[#C9A84C] flex items-center justify-center">
                <span className="font-serif text-[#C9A84C] text-xl font-bold">R</span>
              </div>
              <div>
                <p className="font-serif text-[#C9A84C] text-lg tracking-wider">MEZCAL ESPADÍN</p>
                <p className="text-[#8A8A7A] text-[10px] tracking-[0.3em] uppercase">
                  Artesanal de Oaxaca
                </p>
              </div>
            </div>
            <p className="text-[#8A8A7A] text-sm leading-relaxed">
              Mezcal artesanal elaborado en pequeños lotes con maguey Espadín maduro.
              Denominación de Origen Protegida. Palenque en Santana del Río, Oaxaca. Maestro mezcalero: Carlos Rodríguez.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-serif text-[#C9A84C] text-lg mb-4">Navegación</h4>
            <ul className="space-y-2">
              {[
                { label: 'Inicio', href: '#hero' },
                { label: 'Embotellados', href: '#embotellados' },
                { label: 'Cremas', href: '#cremas' },
                { label: 'Proceso', href: '#proceso' },
                { label: 'Palenque', href: '#nosotros' },
                { label: 'Contacto', href: '#contacto' },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#8A8A7A] hover:text-[#C9A84C] transition-colors text-sm"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-[#C9A84C] text-lg mb-4">Contacto</h4>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => openWhatsApp()}
                  className="flex items-center gap-2 text-[#8A8A7A] hover:text-[#25D366] transition-colors text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  951 201 2826
                </button>
              </li>
              <li>
                <button
                  onClick={() => openWhatsApp2()}
                  className="flex items-center gap-2 text-[#8A8A7A] hover:text-[#25D366] transition-colors text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  951 651 0457
                </button>
              </li>
              <li>
                <span className="flex items-center gap-2 text-[#8A8A7A] text-sm">
                  <MapPin className="w-4 h-4 flex-shrink-0" />
                  Loma Bonita #16, Col. Shaguibloo, Mitla, Oaxaca (Punto de venta)
                </span>
              </li>
              <li>
                <span className="flex items-center gap-2 text-[#8A8A7A] text-sm">
                  <MapPin className="w-4 h-4 flex-shrink-0" />
                  Palenque: Santana del Río, Oaxaca
                </span>
              </li>
              <li>
                <span className="flex items-center gap-2 text-[#8A8A7A] text-sm">
                  <Star className="w-4 h-4 flex-shrink-0" />
                  Maestro mezcalero: Carlos Rodríguez
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#C9A84C]/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#8A8A7A] text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Mezcal Espadín. Todos los derechos reservados.
            NOM-070X · Envasado de Origen
          </p>
          <div className="flex items-center gap-2 text-[#8A8A7A] text-xs">
            <span>Hecho en</span>
            <span className="text-[#C9A84C]">🇲🇽</span>
            <span>Santana del Río, Oaxaca, México</span>
          </div>
        </div>

        {/* Credits */}
        <div className="border-t border-[#C9A84C]/5 pt-5 mt-6 flex flex-col sm:flex-row items-center justify-center gap-2">
          <p className="text-[#8A8A7A]/60 text-xs text-center">
            Desarrollo web y catálogo digital por
          </p>
          <a
            href="https://synkdata.online"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C9A84C]/70 hover:text-[#C9A84C] text-xs font-semibold tracking-wider transition-colors"
          >
            synkdata.online
          </a>
          <span className="text-[#8A8A7A]/30 text-xs mx-2">|</span>
          <a
            href="/admin"
            className="text-[#8A8A7A]/40 hover:text-[#8A8A7A] text-xs tracking-wider transition-colors"
          >
            Admin
          </a>
        </div>
      </div>
    </footer>
  )
}

/* ─────────────── Main Page ─────────────── */
export default function Home() {
  const { embotellados, cremas, loading } = useProducts()

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0A0A]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-[#C9A84C] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <>
            <EmbotelladosSection products={embotellados} />
            <CremasSection products={cremas} />
          </>
        )}
        <ProcessSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
      <ScrollTop />
    </div>
  )
}
