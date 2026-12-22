import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

/**
 * Editorial boutique header + top masthead for the Product Catalog.
 * Keeps top chrome minimal so it can later be replaced by the shared team Navbar.
 */
export default function CatalogHeader({
  wishlistCount = 0,
  showWishlistOnly = false,
  onToggleWishlistOnly,
}) {
  return (
    <>
      {/* Minimal Boutique Navigation Strip */}
      <header className="sticky top-0 z-30 border-b border-[#C6A15B]/30 bg-[#F6F1E8]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/products"
            className="flex items-center gap-3 text-[#171717] transition-opacity hover:opacity-80"
            aria-label="CHRONOS Product Catalog"
          >
            <span className="flex h-7 w-7 items-center justify-center border border-[#C6A15B] bg-[#171717] font-serif text-sm tracking-wider text-[#C6A15B]">
              C
            </span>
            <span className="font-serif text-xl font-medium tracking-[0.26em] uppercase sm:text-2xl">
              Chronos
            </span>
          </Link>

          <nav aria-label="Catalog navigation" className="flex items-center gap-4 sm:gap-6">
            <span className="hidden text-[11px] font-medium tracking-[0.2em] text-[#77736D] uppercase sm:inline">
              Boutique Collection
            </span>

            <button
              type="button"
              onClick={onToggleWishlistOnly}
              aria-pressed={showWishlistOnly}
              aria-label={
                showWishlistOnly
                  ? `Showing saved watches (${wishlistCount}). Show all watches`
                  : `Filter to saved wishlist watches (${wishlistCount})`
              }
              className={`group flex cursor-pointer items-center gap-2 border px-3 py-1.5 text-xs tracking-[0.14em] uppercase transition-all duration-200 ${
                showWishlistOnly
                  ? 'border-[#171717] bg-[#171717] text-[#F6F1E8]'
                  : 'border-[#C6A15B]/50 bg-white/70 text-[#171717] hover:border-[#A8894E] hover:bg-white'
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110 ${
                  showWishlistOnly
                    ? 'fill-[#C6A15B] text-[#C6A15B]'
                    : wishlistCount > 0
                      ? 'fill-[#C6A15B] text-[#C6A15B]'
                      : 'text-[#A8894E]'
                }`}
                strokeWidth={1.6}
              />
              <span className="hidden sm:inline">Saved</span>
              <span
                className={`chronos-tabular inline-flex min-w-[1.25rem] items-center justify-center text-[11px] font-medium ${
                  showWishlistOnly ? 'text-[#C6A15B]' : 'text-[#171717]'
                }`}
              >
                {wishlistCount}
              </span>
            </button>
          </nav>
        </div>
      </header>

      {/* Editorial Catalog Hero */}
      <section className="border-b border-[#C6A15B]/30 bg-[#E8DFD0]/45">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mb-4 flex items-center justify-center gap-4">
              <span className="h-px w-10 bg-[#C6A15B]" aria-hidden="true" />
              <p className="text-[11px] font-medium tracking-[0.28em] text-[#A8894E] uppercase">
                Curated Watch Catalog
              </p>
              <span className="h-px w-10 bg-[#C6A15B]" aria-hidden="true" />
            </div>

            <h1 className="font-serif text-4xl leading-[1.1] font-normal tracking-[0.01em] text-[#171717] sm:text-5xl lg:text-6xl">
              Discover Timeless Icons
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 font-light text-[#77736D] sm:text-base">
              Explore a thoughtfully curated selection of mechanical and quartz timepieces
              spanning heritage divers, architectural dress watches, and storied chronographs.
            </p>

            <p className="mt-4 text-[11px] tracking-[0.14em] text-[#77736D]/85 uppercase">
              Sample Demonstration Inventory &middot; Prices in INR
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
