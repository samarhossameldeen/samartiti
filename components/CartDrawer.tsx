'use client';

import Link from 'next/link';
import ProductPhoto from './ProductPhoto';
import { Minus, Plus, X } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { useCurrency } from '@/lib/currency-context';
import { formatMoney } from '@/lib/currency';

export default function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lines, setQuantity, remove, subtotal, count } = useCart();
  const { currency, rates } = useCurrency();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button type="button" aria-label="Close cart" className="flex-1 bg-black/60" onClick={onClose} />
      <aside className="flex h-full w-full max-w-md flex-col border-l border-ink-line bg-ink-soft">
        <div className="flex items-center justify-between border-b border-ink-line px-5 py-4">
          <h2 className="font-display text-gold">Your bag ({count})</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="text-muted hover:text-sand">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {lines.length === 0 ? (
            <p className="text-sm text-muted">Your bag is empty.</p>
          ) : (
            <ul className="space-y-4">
              {lines.map((line) => (
                <li key={line.id} className="flex gap-3">
                  <ProductPhoto
                    src={line.imageUrl}
                    alt={line.name}
                    width={72}
                    height={72}
                    className="h-18 w-18 rounded-lg object-contain"
                  />
                  <div className="flex-1">
                    <p className="text-sm text-sand">{line.name}</p>
                    <p className="text-sm text-gold">{line.priceEGP > 0 ? formatMoney(line.priceEGP, currency, rates) : 'Price at opening'}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setQuantity(line.id, line.quantity - 1)}
                        className="rounded border border-ink-line p-1 text-sand"
                        aria-label={`Decrease ${line.name}`}
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-6 text-center text-sm">{line.quantity}</span>
                      <button
                        type="button"
                        onClick={() => setQuantity(line.id, line.quantity + 1)}
                        className="rounded border border-ink-line p-1 text-sand"
                        aria-label={`Increase ${line.name}`}
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => remove(line.id)}
                        className="ml-auto text-xs text-muted hover:text-sand"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-ink-line px-5 py-4">
          <div className="mb-3 flex items-center justify-between text-sm">
            <span className="text-muted">Subtotal</span>
            <span className="text-gold">{subtotal > 0 ? formatMoney(subtotal, currency, rates) : 'Price at opening'}</span>
          </div>
          <Link
            href="/checkout"
            onClick={onClose}
            className={`btn-gold w-full ${lines.length === 0 ? 'pointer-events-none opacity-50' : ''}`}
          >
            Go to checkout
          </Link>
          <p className="mt-2 text-center text-xs text-muted">Shipping is calculated after the order.</p>
        </div>
      </aside>
    </div>
  );
}
