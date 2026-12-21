import { useMemo } from 'react';
import { formatINR } from '../../data/watches';

/**
 * Dual-range price slider paired with accessible INR numeric inputs.
 */
export default function PriceFilter({
  minBound,
  maxBound,
  value,
  onChange,
  step = 5000,
}) {
  const [minVal, maxVal] = value;

  const { leftPct, widthPct } = useMemo(() => {
    const span = Math.max(maxBound - minBound, 1);
    const left = ((minVal - minBound) / span) * 100;
    const right = ((maxVal - minBound) / span) * 100;
    return {
      leftPct: Math.max(0, Math.min(100, left)),
      widthPct: Math.max(0, Math.min(100 - left, right - left)),
    };
  }, [minBound, maxBound, minVal, maxVal]);

  const handleMinSlider = (e) => {
    const nextMin = Math.min(Number(e.target.value), maxVal - step);
    onChange([Math.max(minBound, nextMin), maxVal]);
  };

  const handleMaxSlider = (e) => {
    const nextMax = Math.max(Number(e.target.value), minVal + step);
    onChange([minVal, Math.min(maxBound, nextMax)]);
  };

  const handleMinInput = (e) => {
    const raw = e.target.value;
    if (raw === '') {
      onChange([minBound, maxVal]);
      return;
    }
    const parsed = Number(raw);
    if (Number.isNaN(parsed)) return;
    const clamped = Math.max(minBound, Math.min(parsed, maxVal));
    onChange([clamped, maxVal]);
  };

  const handleMaxInput = (e) => {
    const raw = e.target.value;
    if (raw === '') {
      onChange([minVal, maxBound]);
      return;
    }
    const parsed = Number(raw);
    if (Number.isNaN(parsed)) return;
    const clamped = Math.min(maxBound, Math.max(parsed, minVal));
    onChange([minVal, clamped]);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs text-[#77736D]">
        <span className="chronos-tabular">{formatINR(minVal)}</span>
        <span className="text-[#C6A15B]" aria-hidden="true">
          —
        </span>
        <span className="chronos-tabular">{formatINR(maxVal)}</span>
      </div>

      {/* Dual Range Track */}
      <div className="relative py-2">
        <div className="chronos-range-track">
          <div
            className="chronos-range-active"
            style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
          />
        </div>
        <input
          type="range"
          min={minBound}
          max={maxBound}
          step={step}
          value={minVal}
          onChange={handleMinSlider}
          aria-label="Minimum price in INR"
          className="chronos-range-input"
          style={{ zIndex: minVal > maxBound - step * 4 ? 5 : 3 }}
        />
        <input
          type="range"
          min={minBound}
          max={maxBound}
          step={step}
          value={maxVal}
          onChange={handleMaxSlider}
          aria-label="Maximum price in INR"
          className="chronos-range-input"
          style={{ zIndex: 4 }}
        />
      </div>

      {/* Numeric Inputs */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label
            htmlFor="price-min-input"
            className="mb-1 block text-[10px] tracking-[0.16em] text-[#77736D] uppercase"
          >
            Min (₹)
          </label>
          <input
            id="price-min-input"
            type="number"
            min={minBound}
            max={maxVal}
            step={step}
            value={minVal}
            onChange={handleMinInput}
            className="chronos-tabular h-9 w-full border border-[#C6A15B]/35 bg-white px-2.5 text-xs text-[#171717] transition-colors focus:border-[#A8894E] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="price-max-input"
            className="mb-1 block text-[10px] tracking-[0.16em] text-[#77736D] uppercase"
          >
            Max (₹)
          </label>
          <input
            id="price-max-input"
            type="number"
            min={minVal}
            max={maxBound}
            step={step}
            value={maxVal}
            onChange={handleMaxInput}
            className="chronos-tabular h-9 w-full border border-[#C6A15B]/35 bg-white px-2.5 text-xs text-[#171717] transition-colors focus:border-[#A8894E] focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
