import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext.jsx';
import { WishlistProvider } from './context/WishlistContext.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import WishlistDrawer from './components/WishlistDrawer.jsx';
import Home from './pages/Home.jsx';
import ProductCatalog from './pages/ProductCatalog.jsx';
import WatchDetail from './pages/WatchDetail.jsx';
import Journal from './pages/Journal.jsx';
import Checkout from './pages/Checkout.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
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
          <Route path="/collection" element={<ProductCatalog />} />
          <Route path="/watch/:id" element={<WatchDetail />} />
          <Route path="/products/:id" element={<WatchDetail />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
      <WishlistDrawer />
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
