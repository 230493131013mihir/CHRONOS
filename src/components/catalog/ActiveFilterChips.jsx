import { X } from 'lucide-react';
import { formatINR } from '../../data/watches';

/**
 * Displays removable pills for every active catalog filter plus a Clear All action.
 */
export default function ActiveFilterChips({
  searchQuery,
  filters,
  priceBounds,
  showWishlistOnly,
  onClearSearch,
  onRemoveFilter,
  onResetPrice,
  onClearWishlistOnly,
  onClearAll,
}) {
  const chips = [];

  if (showWishlistOnly) {
    chips.push({
      key: 'wishlist-only',
      label: 'Saved Wishlist Only',
      onRemove: onClearWishlistOnly,
    });
  }

  if (searchQuery.trim()) {
    chips.push({
      key: 'search',
      label: `Search: "${searchQuery.trim()}"`,
      onRemove: onClearSearch,
    });
  }

  const isPriceNarrowed =
    filters.priceRange[0] > priceBounds[0] || filters.priceRange[1] < priceBounds[1];
  if (isPriceNarrowed) {
    chips.push({
      key: 'price',
      label: `${formatINR(filters.priceRange[0])} – ${formatINR(filters.priceRange[1])}`,
      onRemove: onResetPrice,
    });
  }

  const facetLabels = [
    { key: 'brands', prefix: 'Brand' },
    { key: 'movements', prefix: 'Movement' },
    { key: 'conditions', prefix: 'Condition' },
    { key: 'materials', prefix: 'Material' },
    { key: 'types', prefix: 'Type' },
  ];

  facetLabels.forEach(({ key, prefix }) => {
    filters[key].forEach((val) => {
      chips.push({
        key: `${key}-${val}`,
        label: `${prefix}: ${val}`,
        onRemove: () => onRemoveFilter(key, val),
      });
    });
  });

  if (chips.length === 0) return null;

  return (
    <div
      className="flex flex-wrap items-center gap-2 border-b border-[#C6A15B]/25 pb-4"
      aria-label="Active filters"
    >
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={chip.onRemove}
          aria-label={`Remove filter ${chip.label}`}
          className="group inline-flex cursor-pointer items-center gap-1.5 border border-[#C6A15B]/50 bg-[#E8DFD0]/65 px-2.5 py-1 text-[11px] tracking-[0.06em] text-[#171717] transition-colors duration-200 hover:border-[#171717] hover:bg-[#171717] hover:text-[#F6F1E8]"
        >
          <span>{chip.label}</span>
          <X
            className="h-3 w-3 text-[#A8894E] transition-colors group-hover:text-[#C6A15B]"
            strokeWidth={1.8}
          />
        </button>
      ))}

      <button
        type="button"
        onClick={onClearAll}
        className="ml-1 cursor-pointer border-b border-transparent px-1 py-0.5 text-[11px] font-medium tracking-[0.14em] text-[#A8894E] uppercase transition-colors hover:border-[#171717] hover:text-[#171717]"
      >
        Clear All Filters
      </button>
    </div>
  );
}
