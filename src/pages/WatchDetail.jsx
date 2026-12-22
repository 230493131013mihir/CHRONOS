import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { getWatchById } from '../data/watches.js';

const LUXURY_EASE = [0.22, 1, 0.36, 1];

/**
 * TEMPORARY PLACEHOLDER — Route: /watch/:id
 * Assigned owner: Om (branch: feat/product-detail)
 * Replace this file with the full product detail view including dial magnifier,
 * day/night lume toggle, watch variants selector, and technical specifications.
 */
export default function WatchDetail() {
  const { id } = useParams();
  const watch = getWatchById(id);

  return (
    <section className="chronos-container flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: LUXURY_EASE }}
        className="max-w-2xl"
      >
        <p className="eyebrow-gold">Temporary Placeholder · feat/product-detail</p>
        <h1 className="mt-5 font-serif text-4xl font-normal tracking-wide text-ivory sm:text-5xl">
          {watch ? watch.name : 'Timepiece Detail'}
        </h1>
        <p className="mt-2 font-sans text-xs uppercase tracking-[0.26em] text-gold">
          Route ID: {id}
        </p>
        <div className="gold-divider mx-auto my-8 w-40" />
        <p className="text-sm leading-relaxed text-slate-muted sm:text-base">
          {watch ? (
            <>
              Matched shared watch entry from <span className="text-ivory">{watch.brand}</span>.
              This route is ready for <span className="text-ivory">Om</span> to build the dial
              magnifier, day/night lume toggle, variant selector, and technical specification table.
            </>
          ) : (
            <>
              No timepiece matched ID <code className="text-gold">{id}</code> in the shared
              dataset. Ready for <span className="text-ivory">Om</span> to implement detail and
              not-found states.
            </>
          )}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link to="/collection" className="btn-outline-gold">
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            Back to Collection
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
