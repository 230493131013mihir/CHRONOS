import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { CartProvider, useCart } from './context/CartContext.jsx';
import { WishlistProvider, useWishlist } from './context/WishlistContext.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Collection from './pages/Collection.jsx';
import ProductCatalog from './pages/ProductCatalog.jsx';
import ProductDetailPlaceholder from './pages/ProductDetailPlaceholder.jsx';
import WatchDetail from './pages/WatchDetail.jsx';
import Journal from './pages/Journal.jsx';
import Checkout from './pages/Checkout.jsx';

const LUXURY_EASE = [0.22, 1, 0.36, 1];

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
}

/**
 * Lightweight placeholder notice shown only when Navbar's Cart or Wishlist
 * trigger is clicked before feature owners mount their respective drawers.
 * Replace these notices with CartDrawer (feat/cart-checkout) and
 * WishlistDrawer (feat/journal-wishlist) during branch integration.
 */
function DrawerTriggerPlaceholderNotice() {
  const { isCartOpen, closeCart, itemCount } = useCart();
  const { isWishlistOpen, closeWishlist, wishlistCount } = useWishlist();

  const activeNotice = isCartOpen
    ? {
        title: 'Cart Drawer Placeholder',
        detail: `Shopping bag trigger active (${itemCount} items). Ready for Roshni's CartDrawer on feat/cart-checkout.`,
        onClose: closeCart,
        action: { label: 'Go to Checkout', to: '/checkout' },
      }
    : isWishlistOpen
      ? {
          title: 'Wishlist Drawer Placeholder',
          detail: `Wishlist trigger active (${wishlistCount} saved). Ready for the WishlistDrawer on feat/journal-wishlist.`,
          onClose: closeWishlist,
          action: { label: 'Go to Journal', to: '/journal' },
        }
      : null;

  return (
    <AnimatePresence>
      {activeNotice && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.3, ease: LUXURY_EASE }}
          className="fixed bottom-6 right-6 z-50 w-[calc(100%-3rem)] max-w-sm border border-gold/40 bg-charcoal p-5 shadow-2xl"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow-gold">{activeNotice.title}</p>
              <p className="mt-2 text-xs leading-relaxed text-platinum/85">{activeNotice.detail}</p>
              <Link
                to={activeNotice.action.to}
                onClick={activeNotice.onClose}
                className="mt-3 inline-block font-sans text-[11px] uppercase tracking-[0.2em] text-gold underline underline-offset-4 transition-colors hover:text-gold-light"
              >
                {activeNotice.action.label}
              </Link>
            </div>
            <button
              type="button"
              onClick={activeNotice.onClose}
              className="cursor-pointer p-1 text-slate-muted transition-colors hover:text-ivory"
              aria-label="Dismiss placeholder notice"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function NotFound() {
  return (
    <section className="chronos-container flex min-h-[65vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow-gold">404</p>
      <h1 className="mt-4 font-serif text-4xl text-ivory sm:text-5xl">Page Not Found</h1>
      <p className="mt-4 max-w-md text-sm text-slate-muted">
        The requested gallery room could not be located.
      </p>
      <Link to="/" className="btn-outline-gold mt-8">
        Return to CHRONOS
      </Link>
    </section>
  );
}

function AppShell() {
  return (
    <div className="flex min-h-screen flex-col bg-obsidian text-ivory">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/products" element={<ProductCatalog />} />
          <Route path="/products/:id" element={<ProductDetailPlaceholder />} />
          <Route path="/watch/:id" element={<WatchDetail />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <DrawerTriggerPlaceholderNotice />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </WishlistProvider>
    </CartProvider>
  );
}
