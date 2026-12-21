import { useState } from 'react';
import { ChevronDown, RotateCcw } from 'lucide-react';
import PriceFilter from './PriceFilter';
import { FILTER_OPTIONS } from '../../data/watches';

function FilterAccordion({ title, defaultOpen = true, activeCount = 0, children }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-[#C6A15B]/25 py-5 first:pt-2 last:border-b-0">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-center justify-between text-left"
      >
        <span className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-[#171717] uppercase">
          {title}
          {activeCount > 0 && (
            <span className="chronos-tabular inline-flex h-4 min-w-[1rem] items-center justify-center bg-[#C6A15B]/20 px-1 text-[10px] font-medium text-[#A8894E]">
              {activeCount}
            </span>
          )}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[#A8894E] transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
          strokeWidth={1.7}
        />
      </button>

      {isOpen && <div className="mt-4">{children}</div>}
    </div>
  );
}

function CheckboxGroup({ options, selected, counts, onToggle, namePrefix }) {
  return (
    <ul className="space-y-2.5">
      {options.map((option) => {
        const checked = selected.includes(option);
        const count = counts?.[option] ?? 0;
        const inputId = `${namePrefix}-${option.toLowerCase().replace(/\s+/g, '-')}`;

        return (
          <li key={option}>
            <label
              htmlFor={inputId}
              className="group flex cursor-pointer items-center justify-between py-0.5 text-sm transition-colors"
            >
              <span className="flex items-center gap-3">
                <input
                  id={inputId}
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggle(option)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`flex h-4 w-4 shrink-0 items-center justify-center border transition-all duration-200 ${
                    checked
                      ? 'border-[#171717] bg-[#171717]'
                      : 'border-[#C6A15B]/60 bg-white group-hover:border-[#A8894E]'
                  }`}
                >
                  {checked && (
                    <span className="h-1.5 w-1.5 bg-[#C6A15B]" />
                  )}
                </span>
                <span
                  className={`text-[13px] transition-colors ${
                    checked
                      ? 'font-medium text-[#171717]'
                      : 'text-[#77736D] group-hover:text-[#171717]'
                  }`}
                >
                  {option}
                </span>
              </span>
              <span
                className={`chronos-tabular text-[11px] ${
                  count > 0 ? 'text-[#77736D]' : 'text-[#77736D]/45'
                }`}
              >
                {count}
              </span>
            </label>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Shared filter controls used inside both desktop FilterSidebar and mobile FilterDrawer.
 */
export function FilterPanelContent({
  filters,
  priceBounds,
  facetCounts,
  onToggleFilter,
  onPriceChange,
  idPrefix = 'sidebar',
}) {
  const isPriceFiltered =
    filters.priceRange[0] > priceBounds[0] || filters.priceRange[1] < priceBounds[1];

  return (
    <div>
      <FilterAccordion
        title="Brand"
        defaultOpen
        activeCount={filters.brands.length}
      >
        <CheckboxGroup
          options={FILTER_OPTIONS.brands}
          selected={filters.brands}
          counts={facetCounts.brands}
          onToggle={(val) => onToggleFilter('brands', val)}
          namePrefix={`${idPrefix}-brand`}
        />
      </FilterAccordion>

      <FilterAccordion
        title="Price Range"
        defaultOpen
        activeCount={isPriceFiltered ? 1 : 0}
      >
        <PriceFilter
          minBound={priceBounds[0]}
          maxBound={priceBounds[1]}
          value={filters.priceRange}
          onChange={onPriceChange}
        />
      </FilterAccordion>

      <FilterAccordion
        title="Movement"
        defaultOpen
        activeCount={filters.movements.length}
      >
        <CheckboxGroup
          options={FILTER_OPTIONS.movements}
          selected={filters.movements}
          counts={facetCounts.movements}
          onToggle={(val) => onToggleFilter('movements', val)}
          namePrefix={`${idPrefix}-movement`}
        />
      </FilterAccordion>

      <FilterAccordion
        title="Condition"
        defaultOpen
        activeCount={filters.conditions.length}
      >
        <CheckboxGroup
          options={FILTER_OPTIONS.conditions}
          selected={filters.conditions}
          counts={facetCounts.conditions}
          onToggle={(val) => onToggleFilter('conditions', val)}
          namePrefix={`${idPrefix}-condition`}
        />
      </FilterAccordion>

      <FilterAccordion
        title="Case Material"
        defaultOpen
        activeCount={filters.materials.length}
      >
        <CheckboxGroup
          options={FILTER_OPTIONS.materials}
          selected={filters.materials}
          counts={facetCounts.materials}
          onToggle={(val) => onToggleFilter('materials', val)}
          namePrefix={`${idPrefix}-material`}
        />
      </FilterAccordion>

      <FilterAccordion
        title="Watch Type"
        defaultOpen
        activeCount={filters.types.length}
      >
        <CheckboxGroup
          options={FILTER_OPTIONS.types}
          selected={filters.types}
          counts={facetCounts.types}
          onToggle={(val) => onToggleFilter('types', val)}
          namePrefix={`${idPrefix}-type`}
        />
      </FilterAccordion>
    </div>
  );
}

/**
 * Sticky editorial filter sidebar rendered on desktop viewports (lg+).
 */
export default function FilterSidebar({
  filters,
  priceBounds,
  facetCounts,
  activeFilterCount,
  onToggleFilter,
  onPriceChange,
  onClearAll,
}) {
  return (
    <aside
      aria-label="Filter timepieces"
      className="hidden lg:block lg:w-64 lg:shrink-0 xl:w-72"
    >
      <div className="sticky top-24 border border-[#C6A15B]/35 bg-white/70 p-6 backdrop-blur-sm">
        <div className="mb-3 flex items-center justify-between border-b border-[#C6A15B]/40 pb-4">
          <h2 className="font-serif text-xl font-medium tracking-[0.04em] text-[#171717]">
            Refine Collection
          </h2>
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="inline-flex cursor-pointer items-center gap-1 text-[10px] font-medium tracking-[0.16em] text-[#A8894E] uppercase transition-colors hover:text-[#171717]"
            >
              <RotateCcw className="h-3 w-3" strokeWidth={1.7} />
              Reset
            </button>
          )}
        </div>

        <FilterPanelContent
          filters={filters}
          priceBounds={priceBounds}
          facetCounts={facetCounts}
          onToggleFilter={onToggleFilter}
          onPriceChange={onPriceChange}
          idPrefix="desktop"
        />
      </div>
    </aside>
  );
}
