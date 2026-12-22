import { useEffect, useMemo, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import CatalogHeader from '../components/catalog/CatalogHeader';
import SearchBar from '../components/catalog/SearchBar';
import FilterSidebar from '../components/catalog/FilterSidebar';
import FilterDrawer from '../components/catalog/FilterDrawer';
import SortDropdown from '../components/catalog/SortDropdown';
import ActiveFilterChips from '../components/catalog/ActiveFilterChips';
import ProductGrid from '../components/catalog/ProductGrid';
import { FILTER_OPTIONS, PRICE_BOUNDS, WATCHES } from '../data/watches';
import { useWishlist } from '../context/WishlistContext';
import '../styles/catalog.css';

const createInitialFilters = () => ({
  brands: [],
  movements: [],
  conditions: [],
  materials: [],
  types: [],
  priceRange: [...PRICE_BOUNDS],
});

function matchesFacetFilters(watch, filters, excludeKey = null) {
  if (
    excludeKey !== 'brands' &&
    filters.brands.length > 0 &&
    !filters.brands.includes(watch.brand)
  ) {
    return false;
  }
  if (
    excludeKey !== 'movements' &&
    filters.movements.length > 0 &&
    !filters.movements.includes(watch.movement)
  ) {
    return false;
  }
  if (
    excludeKey !== 'conditions' &&
    filters.conditions.length > 0 &&
    !filters.conditions.includes(watch.condition)
  ) {
    return false;
  }
  if (
    excludeKey !== 'materials' &&
    filters.materials.length > 0 &&
    !filters.materials.includes(watch.material)
  ) {
    return false;
  }
  if (
    excludeKey !== 'types' &&
    filters.types.length > 0 &&
    !filters.types.includes(watch.type)
  ) {
    return false;
  }
  if (
    watch.price < filters.priceRange[0] ||
    watch.price > filters.priceRange[1]
  ) {
    return false;
  }
  return true;
}

function matchesSearch(watch, query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;
  return (
    watch.brand.toLowerCase().includes(normalized) ||
    watch.model.toLowerCase().includes(normalized) ||
    watch.name.toLowerCase().includes(normalized)
  );
}

/**
 * CHRONOS — Product Catalog Page
 * Assigned owner: Vaishnavi More (Product Catalog & Filters)
 */
export default function ProductCatalog() {
  const { wishlistIds, wishlistCount } = useWishlist();

  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState(createInitialFilters);
  const [sortBy, setSortBy] = useState('featured');
  const [showWishlistOnly, setShowWishlistOnly] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);

  // Brief editorial shimmer on first mount to demonstrate loading state gracefully
  useEffect(() => {
    const timer = window.setTimeout(() => setIsInitialLoading(false), 320);
    return () => window.clearTimeout(timer);
  }, []);

  const toggleFilter = (group, value) => {
    setFilters((prev) => {
      const current = prev[group];
      const next = current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value];
      return { ...prev, [group]: next };
    });
  };

  const handlePriceChange = (nextRange) => {
    setFilters((prev) => ({ ...prev, priceRange: nextRange }));
  };

  const handleResetPrice = () => {
    setFilters((prev) => ({ ...prev, priceRange: [...PRICE_BOUNDS] }));
  };

  const handleClearAll = () => {
    setSearchQuery('');
    setFilters(createInitialFilters());
    setShowWishlistOnly(false);
  };

  const activeFilterCount = useMemo(() => {
    const facetTotal =
      filters.brands.length +
      filters.movements.length +
      filters.conditions.length +
      filters.materials.length +
      filters.types.length;
    const priceActive =
      filters.priceRange[0] > PRICE_BOUNDS[0] ||
      filters.priceRange[1] < PRICE_BOUNDS[1]
        ? 1
        : 0;
    const searchActive = searchQuery.trim() ? 1 : 0;
    const wishlistActive = showWishlistOnly ? 1 : 0;
    return facetTotal + priceActive + searchActive + wishlistActive;
  }, [filters, searchQuery, showWishlistOnly]);

  // Base list respecting search + optional wishlist filter
  const baseWatches = useMemo(() => {
    return WATCHES.filter((watch) => {
      if (showWishlistOnly && !wishlistIds.includes(watch.id)) return false;
      return matchesSearch(watch, searchQuery);
    });
  }, [searchQuery, showWishlistOnly, wishlistIds]);

  // Cross-faceted counts so users always see accurate availability per option
  const facetCounts = useMemo(() => {
    const compute = (filterKey, watchField, options) => {
      const pool = baseWatches.filter((w) =>
        matchesFacetFilters(w, filters, filterKey)
      );
      return options.reduce((acc, opt) => {
        acc[opt] = pool.filter((w) => w[watchField] === opt).length;
        return acc;
      }, {});
    };

    return {
      brands: compute('brands', 'brand', FILTER_OPTIONS.brands),
      movements: compute('movements', 'movement', FILTER_OPTIONS.movements),
      conditions: compute('conditions', 'condition', FILTER_OPTIONS.conditions),
      materials: compute('materials', 'material', FILTER_OPTIONS.materials),
      types: compute('types', 'type', FILTER_OPTIONS.types),
    };
  }, [baseWatches, filters]);

  // Filtered and sorted results
  const filteredWatches = useMemo(() => {
    const matched = baseWatches.filter((watch) =>
      matchesFacetFilters(watch, filters)
    );

    const sorted = [...matched];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        sorted.sort((a, b) => b.year - a.year || b.price - a.price);
        break;
      case 'featured':
      default:
        // Preserves curated editorial order defined in watches.js
        break;
    }

    return sorted;
  }, [baseWatches, filters, sortBy]);

  return (
    <div className="min-h-screen bg-[#F6F1E8] text-[#171717]">
      <CatalogHeader
        wishlistCount={wishlistCount}
        showWishlistOnly={showWishlistOnly}
        onToggleWishlistOnly={() => setShowWishlistOnly((prev) => !prev)}
      />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        {/* Top Utility Toolbar: Search, Mobile Filter Trigger, Product Count, Sort */}
        <section
          aria-label="Search and sort controls"
          className="mb-8 flex flex-col gap-4 border-b border-[#C6A15B]/30 pb-6"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex-1 sm:max-w-md">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                onClear={() => setSearchQuery('')}
              />
            </div>

            <div className="flex items-center gap-3">
              {/* Mobile/Tablet Filter Drawer Button */}
              <button
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                className="flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 border border-[#171717] bg-[#171717] px-4 text-[11px] font-medium tracking-[0.16em] text-[#F6F1E8] uppercase transition-colors hover:border-[#A8894E] hover:bg-[#A8894E] sm:flex-none lg:hidden"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.7} />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span className="chronos-tabular inline-flex h-4 min-w-[1rem] items-center justify-center bg-[#C6A15B] px-1 text-[10px] font-semibold text-[#171717]">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <SortDropdown value={sortBy} onChange={setSortBy} />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <p
              className="chronos-tabular text-xs tracking-[0.12em] text-[#77736D] uppercase"
              aria-live="polite"
            >
              Showing{' '}
              <span className="font-semibold text-[#171717]">
                {filteredWatches.length}
              </span>{' '}
              of{' '}
              <span className="font-semibold text-[#171717]">
                {WATCHES.length}
              </span>{' '}
              {filteredWatches.length === 1 ? 'Timepiece' : 'Timepieces'}
              {showWishlistOnly ? ' (Saved Wishlist)' : ''}
            </p>

            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={handleClearAll}
                className="cursor-pointer text-[11px] font-medium tracking-[0.14em] text-[#A8894E] uppercase transition-colors hover:text-[#171717]"
              >
                Reset All ({activeFilterCount})
              </button>
            )}
          </div>
        </section>

        {/* Main Content Grid: Desktop Filter Sidebar + Results */}
        <div className="flex items-start gap-8 xl:gap-10">
          <FilterSidebar
            filters={filters}
            priceBounds={PRICE_BOUNDS}
            facetCounts={facetCounts}
            activeFilterCount={activeFilterCount}
            onToggleFilter={toggleFilter}
            onPriceChange={handlePriceChange}
            onClearAll={handleClearAll}
          />

          <section className="min-w-0 flex-1" aria-label="Watch catalog results">
            <div className="mb-6">
              <ActiveFilterChips
                searchQuery={searchQuery}
                filters={filters}
                priceBounds={PRICE_BOUNDS}
                showWishlistOnly={showWishlistOnly}
                onClearSearch={() => setSearchQuery('')}
                onRemoveFilter={toggleFilter}
                onResetPrice={handleResetPrice}
                onClearWishlistOnly={() => setShowWishlistOnly(false)}
                onClearAll={handleClearAll}
              />
            </div>

            <ProductGrid
              watches={filteredWatches}
              isLoading={isInitialLoading}
              showWishlistOnly={showWishlistOnly}
              onResetFilters={handleClearAll}
            />
          </section>
        </div>
      </main>

      {/* Subtle Editorial Footer */}
      <footer className="mt-16 border-t border-[#C6A15B]/30 bg-[#E8DFD0]/45">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p className="font-serif text-base tracking-[0.22em] text-[#171717] uppercase">
            Chronos
          </p>
          <p className="text-[11px] tracking-[0.08em] text-[#77736D]">
            Time, Preserved. &middot; Catalog &amp; filter demonstration using sample data.
          </p>
        </div>
      </footer>

      {/* Mobile / Tablet Filter Drawer */}
      <FilterDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        filters={filters}
        priceBounds={PRICE_BOUNDS}
        facetCounts={facetCounts}
        resultCount={filteredWatches.length}
        activeFilterCount={activeFilterCount}
        onToggleFilter={toggleFilter}
        onPriceChange={handlePriceChange}
        onClearAll={handleClearAll}
      />
    </div>
  );
}
