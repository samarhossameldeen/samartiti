'use client';

import { useCurrency } from '@/lib/currency-context';
import { CURRENCIES, type CurrencyCode } from '@/lib/currency';

export default function CurrencySwitch() {
  const { currency, setCurrency } = useCurrency();

  return (
    <label className="flex items-center gap-2 text-xs text-muted">
      <span className="sr-only">Currency</span>
      <select
        value={currency}
        onChange={(event) => setCurrency(event.target.value as CurrencyCode)}
        className="rounded-full border border-ink-line bg-ink px-3 py-1.5 text-xs text-sand outline-none focus:border-gold"
      >
        {CURRENCIES.map((code) => (
          <option key={code} value={code}>
            {code}
          </option>
        ))}
      </select>
    </label>
  );
}
