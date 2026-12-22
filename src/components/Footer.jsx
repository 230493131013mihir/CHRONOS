import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Mail, MapPin, Phone } from 'lucide-react';

const COLLECTION_LINKS = [
  { label: 'All Timepieces', to: '/collection' },
  { label: 'Chronographs', to: '/collection?category=Chronograph' },
  { label: 'Vintage Archive', to: '/collection?category=Vintage' },
  { label: 'Dress Watches', to: '/collection?category=Dress' },
];

const BOUTIQUE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'The Journal', to: '/journal' },
  { label: 'Checkout', to: '/checkout' },
];

/**
 * Shared global footer for CHRONOS.
 * Reusable across every route with boutique metadata, navigation links,
 * placeholder salon contact details, and newsletter signup UI.
 */
export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'error' | 'subscribed'

  const handleSubscribe = (event) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      return;
    }
    setStatus('subscribed');
    setEmail('');
  };

  return (
    <footer className="border-t border-platinum/12 bg-charcoal text-ivory">
      <div className="chronos-container py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block" aria-label="CHRONOS home">
              <span className="font-serif text-2xl tracking-[0.26em] text-ivory">CHRONOS</span>
              <span className="mt-1.5 block font-sans text-[10px] uppercase tracking-[0.34em] text-gold">
                Time, Preserved.
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-muted">
              A private horological gallery dedicated to mechanical artistry, archival chronographs,
              and enduring craftsmanship. All timepieces and maisons featured here are fictional
              entries created for demonstration purposes.
            </p>
          </div>

          {/* Collections */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
              Collections
            </h3>
            <ul className="mt-5 space-y-3">
              {COLLECTION_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm text-platinum/80 transition-colors duration-300 hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Boutique & Contact Placeholder */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
              The Boutique
            </h3>
            <ul className="mt-5 space-y-3">
              {BOUTIQUE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm text-platinum/80 transition-colors duration-300 hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-2.5 border-t border-platinum/10 pt-5 text-xs text-slate-muted">
              <p className="flex items-center gap-2.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-gold/80" strokeWidth={1.5} />
                <span>Rue du Rhone 48, 1204 Geneva (Placeholder)</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-3.5 w-3.5 shrink-0 text-gold/80" strokeWidth={1.5} />
                <span>+41 22 555 0194 (Placeholder)</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-3.5 w-3.5 shrink-0 text-gold/80" strokeWidth={1.5} />
                <span>concierge@chronos-demo.example</span>
              </p>
            </div>
          </div>

          {/* Newsletter UI */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
              Private Dispatch
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-slate-muted">
              Receive seasonal archive essays and advance notices of curated releases.
            </p>

            <form onSubmit={handleSubscribe} className="mt-5" noValidate>
              <label htmlFor="chronos-newsletter-email" className="sr-only">
                Email address for newsletter
              </label>
              <div className="flex items-stretch border border-platinum/20 bg-obsidian/70 transition-colors duration-300 focus-within:border-gold/70">
                <input
                  id="chronos-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Enter your email"
                  autoComplete="email"
                  className="w-full min-w-0 bg-transparent px-4 py-3 text-xs text-ivory placeholder:text-slate-muted/75 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center justify-center border-l border-platinum/15 px-4 text-gold transition-colors duration-300 hover:bg-gold hover:text-obsidian"
                  aria-label="Subscribe to newsletter"
                >
                  {status === 'subscribed' ? (
                    <Check className="h-4 w-4" strokeWidth={1.75} />
                  ) : (
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  )}
                </button>
              </div>
              {status === 'error' && (
                <p className="mt-2 text-xs text-gold-light" role="alert">
                  Please enter a valid email address.
                </p>
              )}
              {status === 'subscribed' && (
                <p className="mt-2 text-xs text-gold" role="status">
                  Thank you. Demo subscription recorded locally.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-platinum/10 pt-8 text-xs text-slate-muted sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} CHRONOS Boutique. Demonstration project only.</p>
          <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-platinum/60">
            Crafted by the CHRONOS Engineering Team
          </p>
        </div>
      </div>
    </footer>
  );
}
