import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const EASE = [0.22, 1, 0.36, 1]

export default function HeroSection() {
  return (
    <section className="relative h-screen min-h-[600px] w-full overflow-hidden bg-[#0B0B0D]">
      {/* Slow-zoom background image */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: EASE }}
      >
        <img
          src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=1920&q=80"
          alt="Luxury mechanical watch close-up on dark background"
          className="h-full w-full object-cover opacity-60"
        />
      </motion.div>

      {/* Dark cinematic overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0D]/70 via-[#0B0B0D]/40 to-[#0B0B0D]" />

      {/* Centered content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.p
          className="mb-6 text-sm uppercase tracking-[0.35em] text-[#C5A059]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          CHRONOS
        </motion.p>

        <motion.h1
          className="font-serif text-5xl leading-tight text-[#F4F1EA] md:text-7xl lg:text-8xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
        >
          TIME, PRESERVED.
        </motion.h1>

        <motion.p
          className="mt-6 max-w-xl text-base leading-relaxed text-[#C8CCD4] md:text-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
        >
          Timeless mechanical craftsmanship, curated for the discerning collector.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
        >
          {/* Primary CTA — gold shimmer fill */}
          <Link
            to="/collection"
            className="group relative inline-flex items-center justify-center gap-2 overflow-hidden border border-[#C5A059] px-8 py-3.5 text-sm uppercase tracking-[0.15em] text-[#C5A059] transition-colors duration-500 hover:text-[#0B0B0D]"
          >
            <span className="absolute inset-0 -translate-x-full bg-[#C5A059] transition-transform duration-500 ease-out group-hover:translate-x-0" />
            <span className="relative z-10">Explore Collection</span>
            <ArrowRight className="relative z-10 h-4 w-4" />
          </Link>

          {/* Secondary CTA */}
          <Link
            to="/journal"
            className="inline-flex items-center justify-center border border-[#8E8E93]/40 px-8 py-3.5 text-sm uppercase tracking-[0.15em] text-[#F4F1EA] transition-colors duration-300 hover:border-[#C5A059] hover:text-[#C5A059]"
          >
            Discover Our Story
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
