import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest First' },
];

/**
 * Accessible custom editorial sorting dropdown.
 */
export default function SortDropdown({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const selected = SORT_OPTIONS.find((opt) => opt.value === value) ?? SORT_OPTIONS[0];

  useEffect(() => {
    function handleOutsideClick(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    function handleEscape(event) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full sm:w-56">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Sort watches. Currently sorted by ${selected.label}`}
        className="flex h-11 w-full cursor-pointer items-center justify-between border border-[#C6A15B]/45 bg-white px-3.5 text-left text-xs tracking-[0.06em] text-[#171717] transition-colors duration-200 hover:border-[#A8894E]"
      >
        <span className="flex items-center gap-2 truncate">
          <span className="text-[10px] font-medium tracking-[0.16em] text-[#77736D] uppercase">
            Sort:
          </span>
          <span className="font-medium text-[#171717]">{selected.label}</span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#A8894E] transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          strokeWidth={1.6}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label="Sort options"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="absolute right-0 z-20 mt-1 w-full border border-[#C6A15B]/50 bg-white py-1 shadow-[0_14px_32px_rgba(23,23,23,0.08)]"
          >
            {SORT_OPTIONS.map((option) => {
              const isActive = option.value === value;
              return (
                <li key={option.value} role="option" aria-selected={isActive}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(option.value);
                      setOpen(false);
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between px-3.5 py-2.5 text-left text-xs transition-colors ${
                      isActive
                        ? 'bg-[#F6F1E8] font-medium text-[#171717]'
                        : 'text-[#77736D] hover:bg-[#F6F1E8]/60 hover:text-[#171717]'
                    }`}
                  >
                    <span>{option.label}</span>
                    {isActive && (
                      <Check className="h-3.5 w-3.5 text-[#A8894E]" strokeWidth={2} />
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
