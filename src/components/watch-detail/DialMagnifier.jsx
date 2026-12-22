import { useRef, useState } from 'react';
import { Search, SearchX } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const LUXURY_EASE = [0.22, 1, 0.36, 1];

export default function DialMagnifier({
  image,
  alt,
  zoom = 2.4,
  lensSize = 150,
}) {
  const frameRef = useRef(null);
  const [enabled, setEnabled] = useState(true);
  const [active, setActive] = useState(false);
  const [lens, setLens] = useState({
    x: 0,
    y: 0,
    backgroundX: 0,
    backgroundY: 0,
    frameWidth: 0,
    frameHeight: 0,
  });

  const updateLens = (event) => {
    if (!enabled || !frameRef.current) return;

    const rect = frameRef.current.getBoundingClientRect();
    const rawX = event.clientX - rect.left;
    const rawY = event.clientY - rect.top;
    const x = Math.min(Math.max(rawX, lensSize / 2), rect.width - lensSize / 2);
    const y = Math.min(Math.max(rawY, lensSize / 2), rect.height - lensSize / 2);

    setLens({
      x,
      y,
      backgroundX: -(x * zoom - lensSize / 2),
      backgroundY: -(y * zoom - lensSize / 2),
      frameWidth: rect.width,
      frameHeight: rect.height,
    });
    setActive(true);
  };

  return (
    <div>
      <div
        ref={frameRef}
        className="relative aspect-square w-full cursor-crosshair overflow-hidden border border-platinum/15 bg-charcoal"
        onPointerEnter={updateLens}
        onPointerMove={updateLens}
        onPointerLeave={() => setActive(false)}
        onPointerDown={updateLens}
        role="img"
        aria-label={alt}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={image}
            src={image}
            alt={alt}
            draggable="false"
            className="h-full w-full select-none object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: LUXURY_EASE }}
          />
        </AnimatePresence>

        {enabled && active && lens.frameWidth > 0 && lens.frameHeight > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.16, ease: LUXURY_EASE }}
            className="pointer-events-none absolute z-10 rounded-full border-2 border-gold bg-charcoal shadow-[0_12px_40px_rgba(0,0,0,.55)]"
            style={{
              left: lens.x - lensSize / 2,
              top: lens.y - lensSize / 2,
              width: lensSize,
              height: lensSize,
              backgroundImage: `url("${image}")`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: `${lens.frameWidth * zoom}px ${lens.frameHeight * zoom}px`,
              backgroundPosition: `${lens.backgroundX}px ${lens.backgroundY}px`,
            }}
          />
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="text-[10px] uppercase tracking-[0.18em] text-slate-muted">
          Move cursor to inspect dial with {zoom.toFixed(1)}x loupe
        </p>
        <button
          type="button"
          onClick={() => {
            setEnabled((current) => !current);
            setActive(false);
          }}
          className="flex h-9 w-9 shrink-0 items-center justify-center border border-gold/35 text-gold transition-colors hover:border-gold hover:text-gold-light"
          aria-label={enabled ? 'Disable dial magnifier' : 'Enable dial magnifier'}
          aria-pressed={enabled}
        >
          {enabled ? <Search className="h-4 w-4" /> : <SearchX className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}
