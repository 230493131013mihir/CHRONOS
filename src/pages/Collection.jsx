import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CATALOG_NOTICE, watches } from '../data/watches.js';

const LUXURY_EASE = [0.22, 1, 0.36, 1];

/**
 * TEMPORARY PLACEHOLDER — Route: /collection
 * Assigned owner: Vaishnavi (branch: feat/catalog-filters)
 * Replace this file with the full product catalog, watch cards, filters,
 * sorting controls, and quick-view modal.
 */
export default function Collection() {
  const sampleWatch = watches[0];

  return (
    <section className="chronos-container flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: LUXURY_EASE }}
        className="max-w-2xl"
      >
        <p className="eyebrow-gold">Temporary Placeholder · feat/catalog-filters</p>
        <h1 className="mt-5 font-serif text-4xl font-normal tracking-wide text-ivory sm:text-5xl">
          The Collection
        </h1>
        <div className="gold-divider mx-auto my-8 w-40" />
        <p className="text-sm leading-relaxed text-slate-muted sm:text-base">
          This route is ready for <span className="text-ivory">Vaishnavi</span> to implement the
          catalog grid, filtering, sorting, and quick-view modal using the{' '}
          <code className="text-gold">{watches.length}</code> shared timepieces exported from{' '}
          <code className="text-ivory">src/data/watches.js</code>.
        </p>
        <p className="mt-3 text-xs text-slate-muted/80">{CATALOG_NOTICE}</p>

        {sampleWatch && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link to={`/watch/${sampleWatch.id}`} className="btn-gold">
              Preview Sample Detail Route
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
            <Link to="/" className="btn-outline-gold">
              Return Home
            </Link>
          </div>
        )}
      </motion.div>
    </section>
  );
}
