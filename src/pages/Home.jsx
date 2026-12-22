import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import HeroSection from '../components/HeroSection'
import CollectionBanner from '../components/CollectionBanner'

const EASE = [0.22, 1, 0.36, 1]

/* ---------------- Countdown logic ---------------- */
function calculate(target) {
  const diff = new Date(target).getTime() - Date.now()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function useCountdown(targetDate) {
  const [timeLeft, setTimeLeft] = useState(() => calculate(targetDate))

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculate(targetDate))
    }, 1000)
    return () => clearInterval(timer)
  }, [targetDate])

  return timeLeft
}

/* ---------------- Craftsmanship section ---------------- */
function CraftsmanshipSection() {
  return (
    <section className="bg-[#141418] px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <motion.div
          className="relative aspect-[4/3] overflow-hidden"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <img
            src="https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=1000&q=80"
            alt="Watchmaker craftsmanship and mechanical movement detail"
            className="h-full w-full object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
        >
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#C5A059]">
            The Craft
          </p>
          <h2 className="font-serif text-3xl leading-tight text-[#F4F1EA] md:text-4xl lg:text-5xl">
            The Art of Timeless Craftsmanship
          </h2>
          <div className="my-6 h-px w-16 bg-[#C5A059]" />
          <p className="text-base leading-relaxed text-[#C8CCD4]">
            Behind every exceptional timepiece lies a legacy of precision,
            patience and mechanical artistry. CHRONOS celebrates the watches
            that transcend generations.
          </p>
          <Link
            to="/journal"
            className="mt-8 inline-flex items-center gap-2 text-sm uppercase tracking-[0.15em] text-[#C5A059] transition-colors hover:text-[#F4F1EA]"
          >
            Read the Journal
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

/* ---------------- Limited release section ---------------- */
function LimitedReleaseSection() {
  // Clearly defined future date — not a real product claim.
  const releaseDate = '2026-12-31T23:59:59'
  const { days, hours, minutes, seconds } = useCountdown(releaseDate)

  const units = [
    { label: 'Days', value: days },
    { label: 'Hours', value: hours },
    { label: 'Minutes', value: minutes },
    { label: 'Seconds', value: seconds },
  ]

  return (
    <section className="bg-[#0B0B0D] px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#C5A059]">
            Limited Release
          </p>
          <h2 className="font-serif text-3xl leading-tight text-[#F4F1EA] md:text-4xl lg:text-5xl">
            An Exclusive Moment in Time
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#C8CCD4]">
            Exceptional timepieces are not made for everyone. Discover our
            upcoming curated release.
          </p>

          <div className="mt-10 grid grid-cols-4 gap-4">
            {units.map((u) => (
              <div
                key={u.label}
                className="border border-[#141418] bg-[#141418] px-3 py-4 text-center"
              >
                <span className="block font-serif text-2xl text-[#C5A059] md:text-3xl">
                  {String(u.value).padStart(2, '0')}
                </span>
                <span className="mt-1 block text-[10px] uppercase tracking-[0.2em] text-[#8E8E93]">
                  {u.label}
                </span>
              </div>
            ))}
          </div>

          <Link
            to="/collection"
            className="mt-10 inline-flex items-center gap-2 border border-[#C5A059] px-6 py-3 text-sm uppercase tracking-[0.15em] text-[#C5A059] transition-colors hover:bg-[#C5A059] hover:text-[#0B0B0D]"
          >
            Discover Collection
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <motion.div
          className="relative aspect-square overflow-hidden lg:aspect-[4/5]"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <img
            src="https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=1000&q=80"
            alt="Premium limited release mechanical watch"
            className="h-full w-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  )
}

/* ---------------- Home page ---------------- */
export default function Home() {
  return (
    <main>
      <HeroSection />
      <CollectionBanner />
      <CraftsmanshipSection />
      <LimitedReleaseSection />
    </main>
  )
}