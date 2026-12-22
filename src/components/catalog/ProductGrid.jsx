import { AnimatePresence } from 'framer-motion';
import ProductCard from './ProductCard';
import EmptyState from './EmptyState';

function ProductCardSkeleton() {
  return (
    <div
      className="flex flex-col border border-[#C6A15B]/20 bg-white"
      aria-hidden="true"
    >
      <div className="chronos-watch-frame chronos-skeleton w-full" />
      <div className="space-y-3 p-5 sm:p-6">
        <div className="chronos-skeleton h-2.5 w-16" />
        <div className="chronos-skeleton h-6 w-3/4" />
        <div className="chronos-skeleton h-3 w-2/3" />
        <div className="mt-4 flex items-center justify-between border-t border-[#C6A15B]/20 pt-4">
          <div className="chronos-skeleton h-5 w-24" />
          <div className="chronos-skeleton h-8 w-28" />
        </div>
      </div>
    </div>
  );
}

/**
 * Responsive product grid with loading skeleton and editorial empty state.
 */
export default function ProductGrid({
  watches,
  isLoading = false,
  showWishlistOnly = false,
  onResetFilters,
}) {
  if (isLoading) {
    return (
      <div
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
        aria-busy="true"
        aria-label="Loading timepieces"
      >
        {Array.from({ length: 6 }).map((_, idx) => (
          <ProductCardSkeleton key={idx} />
        ))}
      </div>
    );
  }

  if (watches.length === 0) {
    return (
      <EmptyState
        showWishlistOnly={showWishlistOnly}
        onReset={onResetFilters}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      <AnimatePresence mode="popLayout">
        {watches.map((watch, index) => (
          <ProductCard key={watch.id} watch={watch} index={index} />
        ))}
      </AnimatePresence>
    </div>
  );
}
