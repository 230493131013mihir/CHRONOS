import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';

const LUXURY_EASE = [0.22, 1, 0.36, 1];

const NAV_LINKS = [
  { label: 'Home', to: '/', end: true },
  { label: 'Collection', to: '/collection' },
  { label: 'Journal', to: '/journal' },
];

/**
 * Shared global navigation bar for CHRONOS.
 *
 * Props:
 * - onWishlistClick?: () => void — Optional handler to open the Wishlist drawer.
 *   Defaults to WishlistContext.openWishlist().
 * - onCartClick?: () => void — Optional handler to open the Cart drawer.
 *   Defaults to CartContext.openCart().
 */
export default function Navbar({ onWishlistClick, onCartClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const { itemCount, openCart } = useCart();
  const { wishlistCount, openWishlist } = useWishlist();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWishlistTrigger = () => {
    if (typeof onWishlistClick === 'function') {
      onWishlistClick();
    } else {
      openWishlist();
    }
  };

  const handleCartTrigger = () => {
    if (typeof onCartClick === 'function') {
      onCartClick();
    } else {
      openCart();
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        scrolled
          ? 'border-b border-platinum/15 bg-obsidian/95 backdrop-blur-md'
          : 'border-b border-platinum/10 bg-obsidian'
      }`}
    >
      <nav
        className="chronos-container flex h-20 items-center justify-between gap-4"
        aria-label="Primary navigation"
      >
        {/* Brand Wordmark */}
        <Link
          to="/"
          className="group flex items-center gap-3 focus-visible:outline-gold"
          aria-label="CHRONOS home"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/55 transition-colors duration-300 group-hover:border-gold"
            aria-hidden="true"
          >
            <span className="relative h-4 w-4 rounded-full border border-gold/40">
              <span className="absolute left-1/2 top-1/2 h-1.5 w-px -translate-x-1/2 -translate-y-full bg-ivory" />
              <span className="absolute left-1/2 top-1/2 h-px w-1.5 -translate-y-1/2 bg-gold" />
            </span>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg tracking-[0.26em] text-ivory transition-colors duration-300 group-hover:text-gold sm:text-xl">
              CHRONOS
            </span>
            <span className="mt-1 font-sans text-[9px] uppercase tracking-[0.34em] text-slate-muted">
              Time, Preserved
            </span>
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-10 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `group relative py-2 font-sans text-xs uppercase tracking-[0.24em] transition-colors duration-300 ${
                    isActive ? 'text-gold' : 'text-ivory/80 hover:text-gold'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-px bg-gold transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                      style={{ transformOrigin: 'center' }}
                      aria-hidden="true"
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Utility Triggers (Wishlist & Cart Drawer Placeholders) */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={handleWishlistTrigger}
            className="relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-transparent text-ivory/85 transition-colors duration-300 hover:border-gold/35 hover:text-gold"
            aria-label={`Open wishlist (${wishlistCount} saved)`}
            data-testid="navbar-wishlist-btn"
          >
            <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
            {wishlistCount > 0 && (
              <span
                className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 font-sans text-[10px] font-semibold leading-none text-obsidian"
                data-testid="navbar-wishlist-count"
              >
                {wishlistCount > 99 ? '99+' : wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={handleCartTrigger}
            className="relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-transparent text-ivory/85 transition-colors duration-300 hover:border-gold/35 hover:text-gold"
            aria-label={`Open shopping bag (${itemCount} items)`}
            data-testid="navbar-cart-btn"
          >
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
            {itemCount > 0 && (
              <span
                className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 font-sans text-[10px] font-semibold leading-none text-obsidian"
                data-testid="navbar-cart-count"
              >
                {itemCount > 99 ? '99+' : itemCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-platinum/20 text-ivory transition-colors duration-300 hover:border-gold/50 hover:text-gold md:hidden"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-panel"
          >
            {mobileMenuOpen ? (
              <X className="h-[18px] w-[18px]" strokeWidth={1.5} />
            ) : (
              <Menu className="h-[18px] w-[18px]" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className="overflow-hidden border-t border-platinum/12 bg-charcoal md:hidden"
          >
            <ul className="chronos-container flex flex-col py-6">
              {NAV_LINKS.map((link) => (
                <li key={link.to} className="border-b border-platinum/10 last:border-b-0">
                  <NavLink
                    to={link.to}
                    end={link.end}
                    className={({ isActive }) =>
                      `block py-4 font-sans text-xs uppercase tracking-[0.26em] transition-colors duration-300 ${
                        isActive ? 'text-gold' : 'text-ivory/85 hover:text-gold'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
              <li className="pt-5">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-muted">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleWishlistTrigger();
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 transition-colors hover:text-gold"
                  >
                    <Heart className="h-4 w-4" strokeWidth={1.5} />
                    Wishlist ({wishlistCount})
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleCartTrigger();
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 transition-colors hover:text-gold"
                  >
                    <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                    Bag ({itemCount})
                  </button>
                </div>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
