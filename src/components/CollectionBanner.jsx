import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

const EASE = [0.22, 1, 0.36, 1]

const collections = [
  {
    title: 'Heritage Chronographs',
    description:
      'Vintage racing-inspired chronographs with warm metallic patina.',
    image:
      'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=80',
    alt: 'Vintage chronograph watch with racing aesthetic',
    href: '/collection',
  },
  {
    title: 'Dress Watches',
    description:
      'Minimal dials, refined cases, and sophisticated leather straps.',
    image:
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800&q=80',
    alt: 'Elegant dress watch with minimal dial and leather strap',
    href: '/collection',
  },
  {
    title: "Diver's Icons",
    description:
      'Rugged mechanical divers with dark blue and black aesthetics.',
    image:
      'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80',
    alt: 'Vintage diving watch with dark bezel',
    href: '/collection',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE },
  },
}

export default function CollectionBanner() {
  return (
    <section className="bg-[#0B0B0D] px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mb-14 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#C5A059]">
            Curated Collections
          </p>
          <h2 className="font-serif text-3xl text-[#F4F1EA] md:text-5xl">
            Three Eras, One Standard
          </h2>
        </motion.div>

        <motion.div
          className="grid gap-8 md:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {collections.map((item) => (
            <motion.article
              key={item.title}
              variants={cardVariants}
              className="group relative overflow-hidden border border-[#141418] bg-[#141418]"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-transparent to-transparent" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-serif text-xl text-[#F4F1EA] md:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#8E8E93]">
                  {item.description}
                </p>
                <Link
                  to={item.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-[#C5A059] transition-colors hover:text-[#F4F1EA]"
                >
                  Explore
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}