import { ArrowLeft, Heart } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { WATCHES, formatINR } from '../data/watches';
import { useWishlist } from '../context/WishlistContext';

/**
 * Lightweight route handoff stub for `/products/:id`.
 * Om's assigned Product Details & Interactive Features module should replace this page.
 */
export default function ProductDetailPlaceholder() {
  const { id } = useParams();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const watch = WATCHES.find((item) => item.id === id);

  if (!watch) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#F6F1E8] px-6 text-center">
        <p className="text-[11px] tracking-[0.24em] text-[#A8894E] uppercase">
          Route Handoff
        </p>
        <h1 className="mt-3 font-serif text-4xl text-[#171717]">
          Timepiece Not Found
        </h1>
        <p className="mt-3 max-w-md text-sm text-[#77736D]">
          No sample catalog record matched ID <code className="text-[#171717]">{id}</code>.
        </p>
        <Link
          to="/products"
          className="mt-7 inline-flex items-center gap-2 border border-[#171717] bg-[#171717] px-6 py-3 text-[11px] tracking-[0.18em] text-[#F6F1E8] uppercase transition-colors hover:border-[#A8894E] hover:bg-[#A8894E]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
          Back to Catalog
        </Link>
      </main>
    );
  }

  const saved = isInWishlist(watch.id);

  return (
    <main className="min-h-screen bg-[#F6F1E8] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl border border-[#C6A15B]/40 bg-white p-8 sm:p-12">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] text-[#A8894E] uppercase transition-colors hover:text-[#171717]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
          Back to Product Catalog
        </Link>

        <div className="mt-8 border-t border-[#C6A15B]/25 pt-8">
          <p className="text-[10px] font-semibold tracking-[0.22em] text-[#A8894E] uppercase">
            Integration Route Stub &middot; /products/{watch.id}
          </p>
          <h1 className="mt-2 font-serif text-3xl text-[#171717] sm:text-4xl">
            {watch.name}
          </h1>
          <p className="chronos-tabular mt-2 text-lg text-[#171717]">
            {formatINR(watch.price)}
          </p>
          <p className="mt-4 text-sm leading-6 text-[#77736D]">
            {watch.description}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-[#C6A15B]/25 py-4 text-xs sm:grid-cols-4">
            <div>
              <dt className="tracking-[0.14em] text-[#77736D] uppercase">Movement</dt>
              <dd className="mt-1 font-medium text-[#171717]">{watch.movement}</dd>
            </div>
            <div>
              <dt className="tracking-[0.14em] text-[#77736D] uppercase">Condition</dt>
              <dd className="mt-1 font-medium text-[#171717]">{watch.condition}</dd>
            </div>
            <div>
              <dt className="tracking-[0.14em] text-[#77736D] uppercase">Material</dt>
              <dd className="mt-1 font-medium text-[#171717]">{watch.material}</dd>
            </div>
            <div>
              <dt className="tracking-[0.14em] text-[#77736D] uppercase">Year</dt>
              <dd className="chronos-tabular mt-1 font-medium text-[#171717]">{watch.year}</dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => toggleWishlist(watch.id)}
              className={`inline-flex cursor-pointer items-center gap-2 border px-5 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors ${
                saved
                  ? 'border-[#171717] bg-[#171717] text-[#F6F1E8]'
                  : 'border-[#C6A15B]/60 bg-white text-[#171717] hover:border-[#171717]'
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 ${
                  saved ? 'fill-[#C6A15B] text-[#C6A15B]' : 'text-[#A8894E]'
                }`}
                strokeWidth={1.6}
              />
              {saved ? 'Saved in Wishlist' : 'Save to Wishlist'}
            </button>

            <p className="text-[11px] text-[#77736D]">
              Full detail view, dial magnifier &amp; lume mode reserved for Om&apos;s module.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
