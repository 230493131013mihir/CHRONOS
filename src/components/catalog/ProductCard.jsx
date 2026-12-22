import { useState } from 'react';
import { ArrowUpRight, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { formatINR } from '../../data/watches';
import { useWishlist } from '../../context/WishlistContext';

/**
 * Luxury boutique product card displaying sample timepiece information.
 * Navigates to `/products/:id` as the integration contract for Om's detail page.
 */
export default function ProductCard({ watch, index = 0 }) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const saved = isInWishlist(watch.id);

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.045, 0.28),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex flex-col border border-[#C6A15B]/30 bg-white transition-all duration-300 hover:border-[#C6A15B] hover:shadow-[0_18px_42px_rgba(23,23,23,0.07)]"
    >
      {/* Watch Image Frame */}
      <div className="chronos-watch-frame relative w-full overflow-hidden">
        {!imgLoaded && !imgError && (
          <div className="chronos-skeleton absolute inset-0" aria-hidden="true" />
        )}

        <Link
          to={`/products/${watch.id}`}
          aria-label={`View details for ${watch.brand} ${watch.model}`}
          className="block h-full w-full"
        >
          {imgError ? (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[#E8DFD0] px-6 text-center">
              <span className="font-serif text-lg tracking-[0.14em] text-[#A8894E] uppercase">
                {watch.brand}
              </span>
              <span className="mt-1 text-xs text-[#77736D]">{watch.model}</span>
            </div>
          ) : (
            <img
              src={watch.image}
              alt={`${watch.brand} ${watch.model} — ${watch.material} ${watch.type} wristwatch (sample photography)`}
              loading="lazy"
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
              className={`h-full w-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-105 ${
                imgLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </Link>

        {/* Subtle Condition Tag */}
        <span
          className={`pointer-events-none absolute top-3.5 left-3.5 border px-2.5 py-1 text-[10px] font-medium tracking-[0.18em] uppercase backdrop-blur-sm ${
            watch.condition === 'Vintage'
              ? 'border-[#C6A15B]/70 bg-[#171717]/88 text-[#F6F1E8]'
              : 'border-[#C6A15B]/50 bg-[#F6F1E8]/92 text-[#171717]'
          }`}
        >
          {watch.condition}
        </span>

        {/* Wishlist Heart Toggle */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.86 }}
          onClick={() => toggleWishlist(watch.id)}
          aria-pressed={saved}
          aria-label={
            saved
              ? `Remove ${watch.brand} ${watch.model} from wishlist`
              : `Save ${watch.brand} ${watch.model} to wishlist`
          }
          className={`absolute top-3.5 right-3.5 flex h-9 w-9 cursor-pointer items-center justify-center border backdrop-blur-sm transition-all duration-200 ${
            saved
              ? 'border-[#C6A15B] bg-[#171717] text-[#C6A15B]'
              : 'border-[#C6A15B]/45 bg-[#F6F1E8]/90 text-[#171717] hover:border-[#A8894E] hover:bg-white'
          }`}
        >
          <Heart
            className={`h-4 w-4 transition-all duration-200 ${
              saved ? 'scale-110 fill-[#C6A15B] text-[#C6A15B]' : ''
            }`}
            strokeWidth={1.6}
          />
        </motion.button>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] font-semibold tracking-[0.22em] text-[#A8894E] uppercase">
            {watch.brand}
          </p>
          <span className="chronos-tabular text-[11px] tracking-[0.08em] text-[#77736D]">
            {watch.year}
          </span>
        </div>

        <h3 className="mt-1.5 font-serif text-[22px] leading-snug font-medium text-[#171717] transition-colors group-hover:text-[#A8894E]">
          <Link to={`/products/${watch.id}`} className="focus:outline-none">
            {watch.model}
          </Link>
        </h3>

        {/* Movement / Material / Type metadata */}
        <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] tracking-[0.08em] text-[#77736D] uppercase">
          <span>{watch.movement}</span>
          <span className="text-[#C6A15B]" aria-hidden="true">
            &bull;
          </span>
          <span>{watch.type}</span>
          <span className="text-[#C6A15B]" aria-hidden="true">
            &bull;
          </span>
          <span>{watch.material}</span>
        </p>

        {/* Bottom Price + CTA Row */}
        <div className="mt-auto pt-5">
          <div className="flex items-end justify-between border-t border-[#C6A15B]/25 pt-4">
            <div>
              <p className="text-[9px] tracking-[0.18em] text-[#77736D] uppercase">
                Sample Price
              </p>
              <p className="chronos-tabular mt-0.5 text-base font-medium tracking-[0.02em] text-[#171717] sm:text-lg">
                {formatINR(watch.price)}
              </p>
            </div>

            <Link
              to={`/products/${watch.id}`}
              className="group/btn inline-flex items-center gap-1.5 border border-[#171717] bg-transparent px-3.5 py-2 text-[10px] font-medium tracking-[0.18em] text-[#171717] uppercase transition-all duration-200 hover:border-[#171717] hover:bg-[#171717] hover:text-[#F6F1E8]"
            >
              <span>View Details</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                strokeWidth={1.6}
              />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
