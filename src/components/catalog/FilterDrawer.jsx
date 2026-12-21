import { useEffect } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { FilterPanelContent } from './FilterSidebar';

/**
 * Collapsible slide-over filter drawer for mobile and tablet viewports.
 */
export default function FilterDrawer({
  isOpen,
  onClose,
  filters,
  priceBounds,
  facetCounts,
  resultCount,
  activeFilterCount,
  onToggleFilter,
  onPriceChange,
  onClearAll,
}) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter timepieces"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#171717]/45 backdrop-blur-[2px]"
          />

          {/* Slide-over Panel */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-full w-full max-w-sm flex-col border-r border-[#C6A15B]/45 bg-[#F6F1E8] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#C6A15B]/35 bg-[#F6F1E8] px-5 py-4">
              <div>
                <h2 className="font-serif text-2xl font-normal text-[#171717]">
                  Filters
                </h2>
                <p className="text-[11px] tracking-[0.14em] text-[#77736D] uppercase">
                  {activeFilterCount > 0
                    ? `${activeFilterCount} Active`
                    : 'All Timepieces'}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close filter drawer"
                className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#C6A15B]/40 bg-white text-[#171717] transition-colors hover:border-[#171717]"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="chronos-scroll flex-1 overflow-y-auto px-5 py-3">
              <FilterPanelContent
                filters={filters}
                priceBounds={priceBounds}
                facetCounts={facetCounts}
                onToggleFilter={onToggleFilter}
                onPriceChange={onPriceChange}
                idPrefix="drawer"
              />
            </div>

            {/* Footer Actions */}
            <div className="grid grid-cols-2 gap-3 border-t border-[#C6A15B]/35 bg-white px-5 py-4">
              <button
                type="button"
                onClick={onClearAll}
                className="h-11 cursor-pointer border border-[#C6A15B]/55 bg-transparent px-4 text-[11px] font-medium tracking-[0.16em] text-[#171717] uppercase transition-colors hover:border-[#171717]"
              >
                Clear All
              </button>
              <button
                type="button"
                onClick={onClose}
                className="chronos-tabular h-11 cursor-pointer border border-[#171717] bg-[#171717] px-4 text-[11px] font-medium tracking-[0.16em] text-[#F6F1E8] uppercase transition-colors hover:border-[#A8894E] hover:bg-[#A8894E]"
              >
                View {resultCount} {resultCount === 1 ? 'Watch' : 'Watches'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
