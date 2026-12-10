'use client';

import ProductPhoto from './ProductPhoto';
import Link from 'next/link';
import { useCart } from '@/lib/cart';
import { formatMoney } from '@/lib/currency';
import { createOrder } from '@/app/checkout/actions';
import { useCurrency } from '@/lib/currency-context';

export default function CheckoutForm({ error }: { error?: string }) {
  const { lines, subtotal, ready } = useCart();
  const { currency, rates } = useCurrency();

  if (!ready) {
    return <p className="text-sm text-muted">Loading your bag…</p>;
  }

  if (lines.length === 0) {
    return (
      <div className="card p-8 text-center">
        <p className="text-sand">Your bag is empty.</p>
        <Link href="/products" className="btn-gold mt-4">
          Browse pieces
        </Link>
      </div>
    );
  }

  const cart = JSON.stringify(lines.map((line) => ({ id: line.id, quantity: line.quantity })));

  return (
    <form action={createOrder} className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <input type="hidden" name="cart" value={cart} />
      <input type="hidden" name="currency" value={currency} />

      <div className="space-y-5">
        {error ? (
          <p className="rounded-xl border border-maroon bg-maroon/30 px-4 py-3 text-sm text-sand">
            {error === 'fields'
              ? 'Please fill every required field.'
              : error === 'email'
                ? 'That email address does not look right.'
                : 'Your bag is empty.'}
          </p>
        ) : null}

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="customerName">Full name *</label>
            <input id="customerName" name="customerName" required className="field" autoComplete="name" />
          </div>
          <div>
            <label className="label" htmlFor="customerEmail">Email *</label>
            <input id="customerEmail" name="customerEmail" type="email" required className="field" autoComplete="email" />
          </div>
          <div>
            <label className="label" htmlFor="customerPhone">Phone *</label>
            <input id="customerPhone" name="customerPhone" required className="field" autoComplete="tel" />
          </div>
          <div>
            <label className="label" htmlFor="country">Country *</label>
            <input id="country" name="country" required className="field" autoComplete="country-name" />
          </div>
        </div>

        <div>
          <label className="label" htmlFor="address">Street address *</label>
          <input id="address" name="address" required className="field" autoComplete="street-address" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="city">City *</label>
            <input id="city" name="city" required className="field" autoComplete="address-level2" />
          </div>
          <div>
            <label className="label" htmlFor="note">Note (optional)</label>
            <input id="note" name="note" className="field" />
          </div>
        </div>

        <div className="rounded-xl border border-ink-line bg-ink-soft p-4 text-sm text-muted">
          <p className="font-medium text-sand">Payment</p>
          <p className="mt-1">
            Card payment is not switched on yet. Your order is recorded now and we will send you a payment
            link by email within one working day. Nothing is charged today.
          </p>
        </div>

        <button type="submit" className="btn-gold w-full">
          Place order
        </button>
      </div>

      <aside className="card h-fit p-5">
        <h2 className="font-display text-lg text-gold">Your bag</h2>
        <ul className="mt-4 space-y-3">
          {lines.map((line) => (
            <li key={line.id} className="flex gap-3">
              <ProductPhoto src={line.imageUrl} alt={line.name} width={56} height={56} className="h-14 w-14 rounded-lg object-contain" />
              <div className="flex-1 text-sm">
                <p className="text-sand">{line.name}</p>
                <p className="text-muted">
                  {line.quantity} × {formatMoney(line.priceEGP, currency, rates)}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center justify-between border-t border-ink-line pt-4 text-sm">
          <span className="text-muted">Subtotal</span>
          <span className="text-gold">{formatMoney(subtotal, currency, rates)}</span>
        </div>
        <p className="mt-2 text-xs text-muted">Shipping is quoted after the order, by destination.</p>
      </aside>
    </form>
  );
}
