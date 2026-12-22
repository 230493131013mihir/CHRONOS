import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronDown,
  Heart,
  Minus,
  Moon,
  Plus,
  ShoppingBag,
  Sun,
} from 'lucide-react';
import { CATALOG_NOTICE, getWatchById, watches } from '../data/watches.js';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import DialMagnifier from '../components/watch-detail/DialMagnifier.jsx';

const LUXURY_EASE = [0.22, 1, 0.36, 1];

export default function WatchDetail() {
  const { id } = useParams();
  const watch = getWatchById(id);

  if (!watch) {
    return (
      <section className="chronos-container flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
          className="max-w-2xl"
        >
          <p className="eyebrow-gold">Timepiece Not Found</p>
          <h1 className="mt-5 font-serif text-4xl font-normal text-ivory sm:text-5xl">
            The requested watch is outside the collection.
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-slate-muted">
            No timepiece matches ID <span className="text-gold">{id}</span>.
          </p>
          <Link to="/collection" className="btn-outline-gold mt-9">
            <ArrowLeft className="h-4 w-4" />
            Back to Collection
          </Link>
        </motion.div>
      </section>
    );
  }

  return <WatchDetailContent key={watch.id} watch={watch} />;
}

function WatchDetailContent({ watch }) {
  const { addToCart, openCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [selectedVariant, setSelectedVariant] = useState(watch?.variants?.[0] || null);
  const [quantity, setQuantity] = useState(1);
  const [nightMode, setNightMode] = useState(false);
  const [added, setAdded] = useState(false);
  const [certificateOpen, setCertificateOpen] = useState(false);

  const variantDelta = selectedVariant?.priceDelta || 0;
  const finalPrice = watch.price + variantDelta;
  const activeStrap = selectedVariant?.strap || watch.strap;
  const priceLabel = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(finalPrice);
  const image = nightMode && watch.lumeImage ? watch.lumeImage : watch.image;
  const relatedWatches = [
    ...watches.filter((item) => item.category === watch.category && item.id !== watch.id),
    ...watches.filter((item) => item.category !== watch.category && item.id !== watch.id),
  ].slice(0, 4);
  const saved = isWishlisted(watch.id);

  const handleAddToBag = () => {
    addToCart({ ...watch, price: finalPrice }, quantity, selectedVariant?.name);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  const formatDelta = (delta) => {
    if (!delta) return 'Included';
    return `${delta > 0 ? '+' : '-'}$${Math.abs(delta).toLocaleString('en-US')}`;
  };

  const specificationRows = [
    ['Caliber', watch.specs?.caliber],
    ['Power Reserve', watch.specs?.powerReserve],
    ['Frequency', watch.specs?.frequency],
    ['Water Resistance', watch.specs?.waterResistance],
    ['Case Material', watch.specs?.caseMaterial],
    ['Crystal', watch.specs?.crystal],
    ['Lug Width', watch.specs?.lugWidth],
    ['Thickness', watch.specs?.thickness],
    ['Jewels', watch.specs?.jewels],
    ['Functions', watch.specs?.functions],
    ['Caseback', watch.specs?.caseback],
  ];

  return (
    <section className="chronos-container pb-20 pt-8 sm:pt-12">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: LUXURY_EASE }}
      >
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-slate-muted">
          <Link to="/" className="transition-colors hover:text-gold">Home</Link>
          <span>/</span>
          <Link to="/collection" className="transition-colors hover:text-gold">Collection</Link>
          <span>/</span>
          <span className="text-platinum/80">{watch.name}</span>
        </nav>

        <div className="gold-divider my-7" />

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(390px,.95fr)] lg:gap-14">
          <div>
            <div className="mb-5 flex items-center justify-between">
              <div className="inline-flex border border-platinum/15 p-1" role="group" aria-label="Lighting mode">
                <button
                  type="button"
                  onClick={() => setNightMode(false)}
                  aria-pressed={!nightMode}
                  className={`flex items-center gap-2 px-3 py-2 text-[10px] uppercase tracking-[0.16em] ${!nightMode ? 'bg-gold text-obsidian' : 'text-slate-muted hover:text-ivory'}`}
                >
                  <Sun className="h-3.5 w-3.5" /> Day
                </button>
                <button
                  type="button"
                  onClick={() => setNightMode(Boolean(watch.lumeImage))}
                  aria-pressed={nightMode}
                  disabled={!watch.lumeImage}
                  className={`flex items-center gap-2 px-3 py-2 text-[10px] uppercase tracking-[0.16em] ${nightMode ? 'bg-gold text-obsidian' : 'text-slate-muted hover:text-ivory'} disabled:cursor-not-allowed disabled:opacity-40`}
                >
                  <Moon className="h-3.5 w-3.5" /> Night
                </button>
              </div>
              <span className="text-[10px] uppercase tracking-[0.18em] text-slate-muted">
                Ref. {watch.id.toUpperCase()}
              </span>
            </div>

            <DialMagnifier
              image={image}
              alt={`${watch.brand} ${watch.name} in ${nightMode ? 'night lume' : 'day'} mode`}
              zoom={2.4}
              lensSize={150}
            />
          </div>

          <motion.div
            key={watch.id}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: LUXURY_EASE }}
            className="lg:pt-8"
          >
            <p className="eyebrow-gold">{watch.brand}</p>
            <h1 className="mt-4 font-serif text-4xl leading-tight font-normal text-ivory sm:text-5xl">
              {watch.name}
            </h1>
            <p className="mt-5 font-serif text-2xl text-gold-light">{priceLabel}</p>

            <p className="mt-7 max-w-xl text-sm leading-7 text-platinum/75">{watch.description}</p>

            <dl className="mt-8 grid grid-cols-2 border-y border-platinum/15 py-5">
              <div className="pr-4">
                <dt className="text-[10px] uppercase tracking-[0.18em] text-slate-muted">Year</dt>
                <dd className="mt-2 text-sm text-ivory">{watch.year}</dd>
              </div>
              <div className="border-l border-platinum/15 pl-5">
                <dt className="text-[10px] uppercase tracking-[0.18em] text-slate-muted">Movement</dt>
                <dd className="mt-2 text-sm text-ivory">{watch.movement}</dd>
              </div>
              <div className="mt-5 pr-4">
                <dt className="text-[10px] uppercase tracking-[0.18em] text-slate-muted">Case</dt>
                <dd className="mt-2 text-sm text-ivory">{watch.caseSize}</dd>
              </div>
              <div className="mt-5 border-l border-platinum/15 pl-5">
                <dt className="text-[10px] uppercase tracking-[0.18em] text-slate-muted">Strap</dt>
                <dd className="mt-2 text-sm text-ivory">{activeStrap}</dd>
              </div>
            </dl>

            {watch.variants?.length > 0 && (
              <div className="mt-8">
                <div className="mb-4 flex items-end justify-between">
                  <h2 className="eyebrow-gold">Select Variant</h2>
                  <span className="text-xs text-slate-muted">{selectedVariant?.name}</span>
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {watch.variants.map((variant) => {
                    const active = selectedVariant?.id === variant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        aria-pressed={active}
                        className={`flex items-center gap-3 border p-3 text-left transition-colors ${active ? 'border-gold bg-gold/8' : 'border-platinum/15 hover:border-gold/50'}`}
                      >
                        <span
                          className="h-8 w-8 shrink-0 rounded-full border border-platinum/30"
                          style={{ backgroundColor: variant.dialColor }}
                        />
                        <span className="min-w-0">
                          <span className="block text-xs text-ivory">{variant.name}</span>
                          <span className="mt-1 block text-[10px] uppercase tracking-[0.12em] text-gold">
                            {formatDelta(variant.priceDelta)}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <div className="flex h-[48px] items-center justify-between border border-platinum/15 px-2 sm:w-32">
                <button
                  type="button"
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                  className="flex h-8 w-8 items-center justify-center text-slate-muted hover:text-gold"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="text-sm" aria-live="polite">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((current) => current + 1)}
                  className="flex h-8 w-8 items-center justify-center text-slate-muted hover:text-gold"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button type="button" onClick={handleAddToBag} className="btn-gold h-[48px] flex-1">
                {added ? 'Added to Bag' : 'Add to Bag'}
                <ShoppingBag className="h-4 w-4" />
              </button>
            </div>

            {added && (
              <button type="button" onClick={openCart} className="mt-3 text-xs uppercase tracking-[0.16em] text-gold underline underline-offset-4">
                View bag
              </button>
            )}

            <button
              type="button"
              onClick={() => toggleWishlist(watch.id)}
              aria-pressed={saved}
              className="btn-outline-gold mt-3 w-full"
            >
              <Heart className="h-4 w-4" fill={saved ? 'currentColor' : 'none'} />
              {saved ? 'Saved in Wishlist' : 'Save to Wishlist'}
            </button>

            <p className="mt-5 text-[10px] leading-relaxed text-slate-muted/80">{CATALOG_NOTICE}</p>
          </motion.div>
        </div>

        <div className="mt-16 border-t border-platinum/15 pt-10">
          <p className="eyebrow-gold">Horological Details</p>
          <h2 className="mt-3 font-serif text-3xl text-ivory">Technical Specifications</h2>
          <dl className="mt-7 grid md:grid-cols-2">
            {[
              ['Year', watch.year],
              ['Case Size', watch.caseSize],
              ['Movement', watch.movement],
              ['Active Strap', activeStrap],
              ...specificationRows,
            ].map(([label, value]) => (
              <div key={label} className="grid grid-cols-[145px_1fr] gap-4 border-t border-platinum/15 py-4 pr-4">
                <dt className="text-[10px] uppercase tracking-[0.16em] text-slate-muted">{label}</dt>
                <dd className="text-sm leading-6 text-platinum/90">{value ?? 'Not specified'}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 border border-platinum/15">
            <button
              type="button"
              onClick={() => setCertificateOpen((current) => !current)}
              aria-expanded={certificateOpen}
              className="flex w-full items-center justify-between px-5 py-4 text-left"
            >
              <span>
                <span className="eyebrow-gold">Certificate of Authenticity</span>
                <span className="ml-3 text-xs text-slate-muted">(Demo)</span>
              </span>
              <ChevronDown className={`h-4 w-4 text-gold transition-transform ${certificateOpen ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence initial={false}>
              {certificateOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                  className="overflow-hidden"
                >
                  <dl className="grid gap-4 border-t border-platinum/15 px-5 py-5 sm:grid-cols-4">
                    <div><dt className="text-[10px] uppercase text-slate-muted">Maison</dt><dd className="mt-2 text-sm">{watch.brand}</dd></div>
                    <div><dt className="text-[10px] uppercase text-slate-muted">Timepiece</dt><dd className="mt-2 text-sm">{watch.name}</dd></div>
                    <div><dt className="text-[10px] uppercase text-slate-muted">Reference</dt><dd className="mt-2 text-sm">{watch.id.toUpperCase()}</dd></div>
                    <div><dt className="text-[10px] uppercase text-slate-muted">Year</dt><dd className="mt-2 text-sm">{watch.year}</dd></div>
                  </dl>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-16">
          <p className="eyebrow-gold">Continue the Collection</p>
          <h2 className="mt-3 font-serif text-3xl text-ivory">Related Timepieces</h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedWatches.map((item) => (
              <Link
                key={item.id}
                to={`/watch/${item.id}`}
                className="group border border-platinum/15 bg-charcoal/40 transition-colors hover:border-gold/45"
              >
                <div className="aspect-square overflow-hidden">
                  <img src={item.image} alt={`${item.brand} ${item.name}`} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="p-4">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-gold">{item.brand}</p>
                  <h3 className="mt-2 font-serif text-lg text-ivory">{item.name}</h3>
                  <p className="mt-3 text-sm text-platinum/80">${item.price.toLocaleString('en-US')}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
