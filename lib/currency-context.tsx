'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CURRENCIES, type CurrencyCode, type Rates } from './currency';

type CurrencyContextValue = {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  rates: Rates;
  updatedAt: string;
};

const STORAGE_KEY = 'samartiti.currency';
const CurrencyContext = createContext<CurrencyContextValue | undefined>(undefined);

export function CurrencyProvider({
  children,
  rates,
  updatedAt,
  initialCurrency = 'EGP',
}: {
  children: React.ReactNode;
  rates: Rates;
  updatedAt: string;
  initialCurrency?: CurrencyCode;
}) {
  const [currency, setCurrencyState] = useState<CurrencyCode>(initialCurrency);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && (CURRENCIES as readonly string[]).includes(stored)) {
      setCurrencyState(stored as CurrencyCode);
    }
  }, []);

  const value = useMemo<CurrencyContextValue>(
    () => ({
      currency,
      rates,
      updatedAt,
      setCurrency: (code) => {
        setCurrencyState(code);
        try {
          window.localStorage.setItem(STORAGE_KEY, code);
        } catch {
          // ignore storage errors
        }
      },
    }),
    [currency, rates, updatedAt]
  );

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error('useCurrency must be used inside CurrencyProvider');
  return ctx;
}
