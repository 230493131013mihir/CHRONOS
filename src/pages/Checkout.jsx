import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

const LUXURY_EASE = [0.22, 1, 0.36, 1];

/**
 * TEMPORARY PLACEHOLDER — Route: /checkout
 * Assigned owner: Roshni (branch: feat/cart-checkout)
 * Replace this file with the full checkout experience and order confirmation flow.
 */
export default function Checkout() {
  const { itemCount, cartTotal } = useCart();

  return (
    <section className="chronos-container flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: LUXURY_EASE }}
        className="max-w-2xl"
      >
        <p className="eyebrow-gold">Temporary Placeholder · feat/cart-checkout</p>
        <h1 className="mt-5 font-serif text-4xl font-normal tracking-wide text-ivory sm:text-5xl">
          Checkout
        </h1>
        <div className="gold-divider mx-auto my-8 w-40" />
        <p className="text-sm leading-relaxed text-slate-muted sm:text-base">
          This route is ready for <span className="text-ivory">Roshni</span> to implement the
          checkout workflow and order confirmation using{' '}
          <code className="text-ivory">useCart()</code>.
        </p>

        <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-6 border border-platinum/15 bg-charcoal px-6 py-4 text-xs uppercase tracking-[0.2em] text-platinum">
          <span>Items in Bag: {itemCount}</span>
          <span className="text-gold">Total: ${cartTotal.toLocaleString()}</span>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link to="/collection" className="btn-outline-gold">
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            Continue Browsing
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
