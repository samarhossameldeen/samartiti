'use client';

import { useCurrency } from '@/lib/currency-context';
import { formatMoney } from '@/lib/currency';

export default function Price({ egp, className }: { egp: number; className?: string }) {
  const { currency, rates } = useCurrency();
  return <span className={className}>{formatMoney(egp, currency, rates)}</span>;
}
