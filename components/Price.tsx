'use client';

import { useCurrency } from '@/lib/currency-context';
import { formatMoney } from '@/lib/currency';

export default function Price({ egp, className }: { egp: number; className?: string }) {
  const { currency, rates } = useCurrency();
  if (!(egp > 0)) return <span className={className}>Price at opening</span>;
  return <span className={className}>{formatMoney(egp, currency, rates)}</span>;
}
