import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const LUXURY_EASE = [0.22, 1, 0.36, 1];

/**
 * TEMPORARY PLACEHOLDER — Route: /journal
 * Assigned branch: feat/journal-wishlist
 * Replace this file with the editorial journal stories, wishlist integration,
 * and private viewing booking modal.
 */
export default function Journal() {
  return (
    <section className="chronos-container flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: LUXURY_EASE }}
        className="max-w-2xl"
      >
        <p className="eyebrow-gold">Temporary Placeholder · feat/journal-wishlist</p>
        <h1 className="mt-5 font-serif text-4xl font-normal tracking-wide text-ivory sm:text-5xl">
          The Journal
        </h1>
        <div className="gold-divider mx-auto my-8 w-40" />
        <p className="text-sm leading-relaxed text-slate-muted sm:text-base">
          This route is ready for the <span className="text-ivory">feat/journal-wishlist</span>{' '}
          branch to implement horological essays, saved wishlist curation, and the private viewing
          modal.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link to="/collection" className="btn-gold">
            View Collection
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
          <Link to="/" className="btn-outline-gold">
            Return Home
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
