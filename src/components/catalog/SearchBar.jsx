import { Search, X } from 'lucide-react';

/**
 * Editorial search input that filters watches by brand, model, or full name.
 */
export default function SearchBar({ value, onChange, onClear, id = 'catalog-search' }) {
  return (
    <div className="relative w-full">
      <label htmlFor={id} className="sr-only">
        Search watches by brand, model, or name
      </label>
      <Search
        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A8894E]"
        strokeWidth={1.6}
        aria-hidden="true"
      />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by brand, model, or timepiece…"
        autoComplete="off"
        className="h-11 w-full border border-[#C6A15B]/45 bg-white pr-10 pl-10 text-sm text-[#171717] placeholder:text-[#77736D]/80 transition-colors duration-200 hover:border-[#A8894E] focus:border-[#A8894E] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear search query"
          className="absolute top-1/2 right-2.5 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center text-[#77736D] transition-colors hover:text-[#171717]"
        >
          <X className="h-3.5 w-3.5" strokeWidth={1.75} />
        </button>
      )}
    </div>
  );
}
