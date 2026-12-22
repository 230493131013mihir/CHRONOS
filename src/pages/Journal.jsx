import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen, Calendar, Check, Clock, MapPin, X } from 'lucide-react';

const LUXURY_EASE = [0.22, 1, 0.36, 1];

const articles = [
  {
    id: 1,
    category: 'HOROLOGY',
    title: 'The Art of Mechanical Watchmaking',
    description:
      'Discover the extraordinary craftsmanship behind mechanical timepieces and the intricate movements that bring them to life.',
    read: '5 MIN READ',
    image: 'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=900&q=80',
  },
  {
    id: 2,
    category: "COLLECTOR'S GUIDE",
    title: 'Building a Timeless Watch Collection',
    description:
      'Explore the essentials of collecting luxury watches and choosing timepieces that preserve their value and heritage.',
    read: '7 MIN READ',
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=900&q=80',
  },
  {
    id: 3,
    category: 'HERITAGE',
    title: 'The Legacy of Vintage Timepieces',
    description:
      'Travel through horological history and discover why vintage watches remain treasured by collectors worldwide.',
    read: '6 MIN READ',
    image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=900&q=80',
  },
];

export default function Journal() {
  const [viewingOpen, setViewingOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', date: '', salon: 'Geneva Salon' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setSubmitted(true);
  };

  const resetModal = () => {
    setViewingOpen(false);
    setSubmitted(false);
    setForm({ name: '', email: '', date: '', salon: 'Geneva Salon' });
  };

  return (
    <main className="min-h-screen bg-obsidian text-ivory">
      <section className="chronos-container py-16 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
          className="mx-auto max-w-2xl text-center"
        >
          <BookOpen className="mx-auto mb-5 h-8 w-8 text-gold" strokeWidth={1.35} />
          <p className="eyebrow-gold">Stories Beyond Time</p>
          <h1 className="mt-4 font-serif text-4xl font-normal text-ivory sm:text-5xl lg:text-6xl">
            The Collector&apos;s Journal
          </h1>
          <div className="gold-divider mx-auto my-7 w-32" />
          <p className="text-sm leading-relaxed text-slate-muted sm:text-base">
            A celebration of horological heritage, mechanical artistry, and timeless elegance.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {articles.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.65, delay: idx * 0.1, ease: LUXURY_EASE }}
              className="group flex flex-col overflow-hidden border border-platinum/12 bg-charcoal/70 transition-colors duration-300 hover:border-gold/50"
            >
              <div className="aspect-[16/10] overflow-hidden bg-obsidian">
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <p className="eyebrow-gold">{article.category}</p>
                <h2 className="mt-4 font-serif text-2xl leading-snug text-ivory">
                  {article.title}
                </h2>
                <p className="mt-4 flex-1 text-sm leading-7 text-slate-muted">
                  {article.description}
                </p>
                <div className="mt-7 flex items-center justify-between border-t border-platinum/10 pt-5 text-xs text-gold">
                  <span className="inline-flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                    {article.read}
                  </span>
                  <Link
                    to="/collection"
                    className="inline-flex items-center gap-1.5 uppercase tracking-[0.16em] transition-colors hover:text-ivory"
                  >
                    Explore
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Private Viewing Invitation */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
          className="mt-20 flex flex-col items-start justify-between gap-8 border border-gold/30 bg-charcoal p-8 sm:p-12 lg:flex-row lg:items-center"
        >
          <div className="max-w-xl">
            <p className="eyebrow-gold">By Appointment Only</p>
            <h2 className="mt-3 font-serif text-3xl text-ivory sm:text-4xl">
              Request a Private Viewing
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-muted">
              Experience curated chronographs and vintage archive pieces with a dedicated
              horologist in our demonstration salon.
            </p>
          </div>
          <button type="button" onClick={() => setViewingOpen(true)} className="btn-gold shrink-0">
            Book Private Viewing
            <Calendar className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </motion.div>
      </section>

      {/* Private Viewing Modal */}
      <AnimatePresence>
        {viewingOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Request a private viewing"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
              onClick={resetModal}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              className="relative z-10 w-full max-w-md border border-gold/35 bg-charcoal p-7 shadow-2xl"
            >
              <button
                type="button"
                onClick={resetModal}
                className="absolute right-5 top-5 cursor-pointer text-slate-muted transition-colors hover:text-ivory"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>

              {submitted ? (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold text-gold">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl text-ivory">Appointment Requested</h3>
                  <p className="mt-3 text-sm text-slate-muted">
                    Thank you, <span className="text-ivory">{form.name}</span>. Your demo private
                    viewing at {form.salon} has been recorded locally.
                  </p>
                  <button type="button" onClick={resetModal} className="btn-gold mt-7">
                    Done
                  </button>
                </div>
              ) : (
                <>
                  <p className="eyebrow-gold">Private Salon</p>
                  <h3 className="mt-2 font-serif text-2xl text-ivory">Reserve Your Viewing</h3>
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div>
                      <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-slate-muted">
                        Full Name
                      </label>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full border border-platinum/20 bg-obsidian px-4 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-slate-muted">
                        Email Address
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full border border-platinum/20 bg-obsidian px-4 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-slate-muted">
                          Preferred Date
                        </label>
                        <input
                          type="date"
                          value={form.date}
                          onChange={(e) => setForm({ ...form, date: e.target.value })}
                          className="w-full border border-platinum/20 bg-obsidian px-3 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-slate-muted">
                          Salon
                        </label>
                        <select
                          value={form.salon}
                          onChange={(e) => setForm({ ...form, salon: e.target.value })}
                          className="w-full border border-platinum/20 bg-obsidian px-3 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
                        >
                          <option>Geneva Salon</option>
                          <option>Mumbai Gallery</option>
                          <option>Virtual Salon</option>
                        </select>
                      </div>
                    </div>
                    <p className="flex items-center gap-2 text-xs text-slate-muted">
                      <MapPin className="h-3.5 w-3.5 text-gold" />
                      Demo booking form — no data leaves your browser.
                    </p>
                    <button type="submit" className="btn-gold mt-2 w-full">
                      Confirm Appointment
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
