'use client';

import { useEffect } from 'react';
import { useCart } from '@/lib/cart';

/** The order is already recorded on the server, so the bag is emptied once the confirmation shows. */
export default function ClearCartOnMount() {
  const { clear } = useCart();
  useEffect(() => {
    clear();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}
