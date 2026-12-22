import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

const LUXURY_EASE = [0.22, 1, 0.36, 1];

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    payment: 'COD',
  });

  const [error, setError] = useState('');
  const [orderRef, setOrderRef] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      setError('Your shopping bag is empty. Add a timepiece before placing an order.');
      return;
    }
    const ref = `CHR-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderRef(ref);
    clearCart();
  };

  if (orderRef) {
    return (
      <section className="chronos-container flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="max-w-lg border border-gold/35 bg-charcoal p-10"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold text-gold">
            <Check className="h-7 w-7" strokeWidth={1.5} />
          </div>
          <p className="eyebrow-gold mt-6">Order Confirmed (Demo)</p>
          <h1 className="mt-3 font-serif text-4xl text-ivory">Thank You, {form.name}</h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-muted">
            Your demonstration order has been recorded with reference{' '}
            <span className="font-mono text-gold">{orderRef}</span>. No payment was charged.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button type="button" onClick={() => navigate('/')} className="btn-gold">
              Return Home
            </button>
            <Link to="/collection" className="btn-outline-gold">
              Explore More
            </Link>
          </div>
        </motion.div>
      </section>
    );
  }

  return (
    <section className="chronos-container py-14 lg:py-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: LUXURY_EASE }}
      >
        <Link
          to="/collection"
          className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.2em] text-slate-muted transition-colors hover:text-gold"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Collection
        </Link>

        <p className="eyebrow-gold mt-6">Private Acquisition</p>
        <h1 className="mt-3 font-serif text-4xl text-ivory sm:text-5xl">Secure Checkout</h1>
        <div className="gold-divider my-8" />

        <div className="grid gap-12 lg:grid-cols-12">
          <form onSubmit={handleSubmit} className="space-y-5 lg:col-span-7">
            {[
              ['name', 'Full Name', 'text'],
              ['email', 'Email Address', 'email'],
              ['phone', 'Phone Number', 'tel'],
              ['address', 'Delivery Address', 'text'],
            ].map(([name, label, type]) => (
              <div key={name}>
                <label
                  htmlFor={`checkout-${name}`}
                  className="mb-1.5 block font-sans text-[11px] uppercase tracking-[0.2em] text-slate-muted"
                >
                  {label}
                </label>
                <input
                  id={`checkout-${name}`}
                  required
                  type={type}
                  name={name}
                  value={form[name]}
                  onChange={handleChange}
                  className="w-full border border-platinum/20 bg-charcoal px-4 py-3 text-sm text-ivory transition-colors focus:border-gold focus:outline-none"
                />
              </div>
            ))}

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="checkout-city"
                  className="mb-1.5 block font-sans text-[11px] uppercase tracking-[0.2em] text-slate-muted"
                >
                  City
                </label>
                <input
                  id="checkout-city"
                  required
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  className="w-full border border-platinum/20 bg-charcoal px-4 py-3 text-sm text-ivory transition-colors focus:border-gold focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="checkout-pincode"
                  className="mb-1.5 block font-sans text-[11px] uppercase tracking-[0.2em] text-slate-muted"
                >
                  PIN / Postal Code
                </label>
                <input
                  id="checkout-pincode"
                  required
                  type="text"
                  name="pincode"
                  value={form.pincode}
                  onChange={handleChange}
                  className="w-full border border-platinum/20 bg-charcoal px-4 py-3 text-sm text-ivory transition-colors focus:border-gold focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="checkout-payment"
                className="mb-1.5 block font-sans text-[11px] uppercase tracking-[0.2em] text-slate-muted"
              >
                Payment Method (Demo)
              </label>
              <select
                id="checkout-payment"
                name="payment"
                value={form.payment}
                onChange={handleChange}
                className="w-full border border-platinum/20 bg-charcoal px-4 py-3 text-sm text-ivory transition-colors focus:border-gold focus:outline-none"
              >
                <option value="COD">Cash / Concierge on Delivery</option>
                <option value="WIRE">Private Bank Wire (Demo)</option>
                <option value="CARD">Credit / Debit Card (Demo)</option>
              </select>
            </div>

            {error && (
              <p className="text-sm text-gold-light" role="alert">
                {error}
              </p>
            )}

            <button type="submit" className="btn-gold mt-4 w-full sm:w-auto">
              Complete Demo Order
            </button>
          </form>

          <aside className="lg:col-span-5">
            <div className="border border-platinum/15 bg-charcoal p-7">
              <p className="eyebrow-gold">Order Summary</p>
              {cartItems.length === 0 ? (
                <p className="mt-5 text-sm text-slate-muted">
                  Your shopping bag is currently empty.{' '}
                  <Link to="/collection" className="text-gold underline underline-offset-4">
                    Browse watches
                  </Link>
                </p>
              ) : (
                <>
                  <ul className="mt-6 divide-y divide-platinum/10">
                    {cartItems.map((item) => (
                      <li key={item.cartItemKey} className="flex items-center gap-4 py-4">
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-16 w-14 shrink-0 border border-platinum/10 bg-obsidian object-cover"
                          />
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-serif text-sm text-ivory">{item.name}</p>
                          <p className="truncate text-xs text-slate-muted">
                            {item.variant} &times; {item.quantity}
                          </p>
                        </div>
                        <p className="font-serif text-sm text-platinum">
                          ${(item.price * item.quantity).toLocaleString('en-US')}
                        </p>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 space-y-2 border-t border-platinum/12 pt-5 text-sm">
                    <div className="flex justify-between text-slate-muted">
                      <span>Insured Courier</span>
                      <span>Complimentary</span>
                    </div>
                    <div className="flex justify-between pt-2 font-serif text-xl text-ivory">
                      <span>Total</span>
                      <span className="text-gold">${cartTotal.toLocaleString('en-US')}</span>
                    </div>
                  </div>
                </>
              )}

              <p className="mt-6 flex items-start gap-2.5 border-t border-platinum/10 pt-5 text-xs leading-relaxed text-slate-muted">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.5} />
                Demonstration checkout only. No real payment or personal data is processed.
              </p>
            </div>
          </aside>
        </div>
      </motion.div>
    </section>
  );
}
