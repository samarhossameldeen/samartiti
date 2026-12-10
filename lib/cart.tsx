'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type CartLine = {
  id: number;
  slug: string;
  name: string;
  priceEGP: number;
  imageUrl: string;
  quantity: number;
};

type CartContextValue = {
  lines: CartLine[];
  ready: boolean;
  add: (line: Omit<CartLine, 'quantity'>, quantity?: number) => void;
  remove: (id: number) => void;
  setQuantity: (id: number, quantity: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
};

const STORAGE_KEY = 'samartiti.cart.v1';
const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  // Load once from localStorage so the cart survives a refresh.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setLines(parsed);
      }
    } catch {
      // ignore unreadable storage
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // ignore storage quota errors
    }
  }, [lines, ready]);

  const value = useMemo<CartContextValue>(() => {
    const add: CartContextValue['add'] = (line, quantity = 1) => {
      setLines((prev) => {
        const existing = prev.find((l) => l.id === line.id);
        if (existing) {
          return prev.map((l) => (l.id === line.id ? { ...l, quantity: l.quantity + quantity } : l));
        }
        return [...prev, { ...line, quantity }];
      });
    };
    const remove = (id: number) => setLines((prev) => prev.filter((l) => l.id !== id));
    const setQuantity = (id: number, quantity: number) =>
      setLines((prev) =>
        quantity <= 0
          ? prev.filter((l) => l.id !== id)
          : prev.map((l) => (l.id === id ? { ...l, quantity } : l))
      );
    const clear = () => setLines([]);
    const count = lines.reduce((sum, l) => sum + l.quantity, 0);
    const subtotal = lines.reduce((sum, l) => sum + l.priceEGP * l.quantity, 0);
    return { lines, ready, add, remove, setQuantity, clear, count, subtotal };
  }, [lines, ready]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
