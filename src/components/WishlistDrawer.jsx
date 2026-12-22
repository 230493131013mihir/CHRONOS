import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { getWatchById } from '../data/watches.js';

const LUXURY_EASE = [0.22, 1, 0.36, 1];

export default function WishlistDrawer() {
  const { wishlistItems, wishlistCount, isWishlistOpen, closeWishlist, removeFromWishlist } =
    useWishlist();
  const { addToCart, openCart } = useCart();

  useEffect(() => {
    if (!isWishlistOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeWishlist();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isWishlistOpen, closeWishlist]);

  const savedWatches = wishlistItems.map((id) => getWatchById(id)).filter(Boolean);

  const handleMoveToBag = (watch) => {
    addToCart(
      {
        id: watch.id,
        name: watch.name || watch.model,
        brand: watch.brand,
        price: watch.price,
        image: watch.image,
      },
      1,
      watch.variants?.[0]?.name || watch.material || 'Standard'
    );
    closeWishlist();
    openCart();
  };

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Wishlist">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={closeWishlist}
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: LUXURY_EASE }}
            className="relative flex h-full w-full max-w-md flex-col border-l border-gold/25 bg-charcoal text-ivory shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-platinum/12 px-6 py-5">
              <div>
                <p className="eyebrow-gold">Personal Archive</p>
                <h2 className="mt-1 font-serif text-2xl text-ivory">
                  Saved Wishlist{' '}
                  <span className="font-sans text-sm text-slate-muted">({wishlistCount})</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={closeWishlist}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-platinum/20 text-slate-muted transition-colors hover:border-gold hover:text-gold"
                aria-label="Close wishlist"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {savedWatches.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <Heart className="h-12 w-12 text-gold/55" strokeWidth={1.25} />
                  <h3 className="mt-5 font-serif text-2xl text-ivory">Your wishlist is empty</h3>
                  <p className="mt-2 max-w-xs text-sm text-slate-muted">
                    Tap the heart on any timepiece to curate your personal collection.
                  </p>
                  <Link to="/collection" onClick={closeWishlist} className="btn-outline-gold mt-8">
                    Browse Collection
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-platinum/10">
                  {savedWatches.map((watch) => (
                    <li key={watch.id} className="flex gap-4 py-5 first:pt-0">
                      <Link
                        to={`/watch/${watch.id}`}
                        onClick={closeWishlist}
                        className="h-24 w-20 shrink-0 overflow-hidden border border-platinum/12 bg-obsidian"
                      >
                        <img
                          src={watch.image}
                          alt={watch.name || watch.model}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="truncate font-sans text-[10px] uppercase tracking-[0.2em] text-gold">
                              {watch.brand}
                            </p>
                            <Link
                              to={`/watch/${watch.id}`}
                              onClick={closeWishlist}
                              className="mt-0.5 block truncate font-serif text-base text-ivory transition-colors hover:text-gold"
                            >
                              {watch.name || watch.model}
                            </Link>
                            <p className="mt-1 font-serif text-sm text-platinum">
                              ${watch.price.toLocaleString('en-US')}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromWishlist(watch.id)}
                            className="cursor-pointer p-1 text-slate-muted transition-colors hover:text-gold"
                            aria-label={`Remove ${watch.name || watch.model} from wishlist`}
                          >
                            <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                          </button>
                        </div>

                        <div className="mt-auto pt-3">
                          <button
                            type="button"
                            onClick={() => handleMoveToBag(watch)}
                            className="inline-flex cursor-pointer items-center gap-2 border border-gold/40 px-3 py-1.5 font-sans text-[10px] uppercase tracking-[0.18em] text-gold transition-colors hover:bg-gold hover:text-obsidian"
                          >
                            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
                            Move to Bag
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
