import { SearchX } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Editorial empty state shown when no timepieces match active filters/search.
 */
export default function EmptyState({ showWishlistOnly = false, onReset }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col items-center justify-center border border-[#C6A15B]/35 bg-white/75 px-6 py-20 text-center"
    >
      <div className="mb-5 flex h-14 w-14 items-center justify-center border border-[#C6A15B]/50 bg-[#F6F1E8]">
        <SearchX className="h-6 w-6 text-[#A8894E]" strokeWidth={1.35} />
      </div>

      <h3 className="font-serif text-2xl font-normal text-[#171717] sm:text-3xl">
        {showWishlistOnly
          ? 'Your Saved Collection Is Empty'
          : 'No Timepieces Match Your Selection'}
      </h3>

      <p className="mt-3 max-w-md text-sm leading-6 text-[#77736D]">
        {showWishlistOnly
          ? 'Tap the heart icon on any watch in the catalog to curate your personal wishlist, saved automatically in your browser.'
          : 'Try broadening your search terms, adjusting the INR price range, or removing one or more filters to view the full collection.'}
      </p>

      <button
        type="button"
        onClick={onReset}
        className="mt-7 cursor-pointer border border-[#171717] bg-[#171717] px-7 py-3 text-[11px] font-medium tracking-[0.2em] text-[#F6F1E8] uppercase transition-colors duration-200 hover:border-[#A8894E] hover:bg-[#A8894E]"
      >
        {showWishlistOnly ? 'Explore All Watches' : 'Clear All Filters'}
      </button>
    </motion.div>
  );
}
