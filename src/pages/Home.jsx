import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CATALOG_NOTICE } from '../data/watches.js';

const LUXURY_EASE = [0.22, 1, 0.36, 1];

/**
 * TEMPORARY PLACEHOLDER — Route: /
 * Assigned owner: Kunal (branch: feat/home-editorial)
 * Replace this file with the full editorial homepage, hero, collection banners,
 * craftsmanship story, and limited release countdown.
 */
export default function Home() {
  return (
    <section className="chronos-container flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: LUXURY_EASE }}
        className="max-w-2xl"
      >
        <p className="eyebrow-gold">Temporary Placeholder · feat/home-editorial</p>
        <h1 className="mt-5 font-serif text-4xl font-normal tracking-wide text-ivory sm:text-6xl">
          Time, Preserved.
        </h1>
        <div className="gold-divider mx-auto my-8 w-40" />
        <p className="text-sm leading-relaxed text-slate-muted sm:text-base">
          This route is ready for <span className="text-ivory">Kunal</span> to implement the
          CHRONOS editorial homepage, hero showcase, collection banners, craftsmanship story, and
          limited release countdown.
        </p>
        <p className="mt-3 text-xs text-slate-muted/80">{CATALOG_NOTICE}</p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link to="/collection" className="btn-gold">
            Explore Collection
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
          <Link to="/journal" className="btn-outline-gold">
            Visit Journal
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
