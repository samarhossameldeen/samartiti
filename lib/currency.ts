export const CURRENCIES = ['EGP', 'USD', 'EUR'] as const;
export type CurrencyCode = (typeof CURRENCIES)[number];

export type Rates = Record<CurrencyCode, number>; // units of currency per 1 EGP

// Fallback only, used when the rates API cannot be reached. Update by hand if the
// deployment has no outbound network access.
const FALLBACK: Rates = { EGP: 1, USD: 0.0185, EUR: 0.017 };

export type RateTable = { rates: Rates; updatedAt: string; source: 'live' | 'fallback' };

export async function getRates(): Promise<RateTable> {
  try {
    const response = await fetch('https://open.er-api.com/v6/latest/EGP', {
      next: { revalidate: 21600 }, // refresh every 6 hours
    });
    if (!response.ok) throw new Error(`rates ${response.status}`);
    const data = (await response.json()) as {
      result?: string;
      rates?: Record<string, number>;
      time_last_update_utc?: string;
    };
    const rates = data.rates;
    if (data.result !== 'success' || !rates?.USD || !rates?.EUR) throw new Error('rates payload');
    return {
      rates: { EGP: 1, USD: rates.USD, EUR: rates.EUR },
      updatedAt: data.time_last_update_utc ?? new Date().toISOString(),
      source: 'live',
    };
  } catch {
    return { rates: FALLBACK, updatedAt: 'fallback', source: 'fallback' };
  }
}

export function convertFromEGP(amountEGP: number, currency: CurrencyCode, rates: Rates): number {
  return amountEGP * rates[currency];
}

export function formatMoney(amountEGP: number, currency: CurrencyCode, rates: Rates): string {
  const value = convertFromEGP(amountEGP, currency, rates);
  return new Intl.NumberFormat('en', {
    style: 'currency',
    currency,
    currencyDisplay: 'code',
    maximumFractionDigits: currency === 'EGP' ? 0 : 2,
  }).format(value);
}

export function isCurrency(value: string | null | undefined): value is CurrencyCode {
  return value === 'EGP' || value === 'USD' || value === 'EUR';
}
