import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

const LUXURY_EASE = [0.22, 1, 0.36, 1];

export default function CartDrawer() {
  const {
    cartItems,
    cartTotal,
    itemCount,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen, closeCart]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={closeCart}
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
                <p className="eyebrow-gold">Your Selection</p>
                <h2 className="mt-1 font-serif text-2xl text-ivory">
                  Shopping Bag <span className="text-sm font-sans text-slate-muted">({itemCount})</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-platinum/20 text-slate-muted transition-colors hover:border-gold hover:text-gold"
                aria-label="Close shopping bag"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cartItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <ShoppingBag className="h-12 w-12 text-gold/55" strokeWidth={1.25} />
                  <h3 className="mt-5 font-serif text-2xl text-ivory">Your bag is empty</h3>
                  <p className="mt-2 max-w-xs text-sm text-slate-muted">
                    Explore our curated luxury and vintage mechanical timepieces.
                  </p>
                  <Link to="/collection" onClick={closeCart} className="btn-outline-gold mt-8">
                    Explore Collection
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-platinum/10">
                  {cartItems.map((item) => (
                    <li key={item.cartItemKey} className="flex gap-4 py-5 first:pt-0">
                      <Link
                        to={`/watch/${item.id}`}
                        onClick={closeCart}
                        className="h-24 w-20 shrink-0 overflow-hidden border border-platinum/12 bg-obsidian"
                      >
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        )}
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="truncate font-sans text-[10px] uppercase tracking-[0.2em] text-gold">
                              {item.brand}
                            </p>
                            <Link
                              to={`/watch/${item.id}`}
                              onClick={closeCart}
                              className="mt-0.5 block truncate font-serif text-base text-ivory transition-colors hover:text-gold"
                            >
                              {item.name}
                            </Link>
                            <p className="mt-0.5 truncate text-xs text-slate-muted">{item.variant}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.cartItemKey)}
                            className="cursor-pointer p-1 text-slate-muted transition-colors hover:text-gold"
                            aria-label={`Remove ${item.name} from bag`}
                          >
                            <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                          </button>
                        </div>

                        <div className="mt-auto flex items-center justify-between pt-3">
                          <div className="inline-flex items-center border border-platinum/20">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.cartItemKey, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                              className="cursor-pointer px-2.5 py-1.5 text-platinum transition-colors hover:text-gold disabled:cursor-not-allowed disabled:opacity-35"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-7 text-center text-xs text-ivory">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.cartItemKey, item.quantity + 1)}
                              className="cursor-pointer px-2.5 py-1.5 text-platinum transition-colors hover:text-gold"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <p className="font-serif text-base text-ivory">
                            ${(item.price * item.quantity).toLocaleString('en-US')}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="border-t border-platinum/12 bg-obsidian/70 px-6 py-5">
                <div className="flex items-center justify-between">
                  <span className="font-sans text-xs uppercase tracking-[0.22em] text-slate-muted">
                    Subtotal
                  </span>
                  <span className="font-serif text-2xl text-gold">
                    ${cartTotal.toLocaleString('en-US')}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-slate-muted">
                  Insured white-glove delivery calculated at checkout (demo).
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link to="/checkout" onClick={closeCart} className="btn-gold w-full">
                    Proceed to Checkout
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="cursor-pointer py-2 font-sans text-[11px] uppercase tracking-[0.2em] text-slate-muted transition-colors hover:text-ivory"
                  >
                    Clear Bag
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
