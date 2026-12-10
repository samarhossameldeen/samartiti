'use client';

import { useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { useCart, type CartLine } from '@/lib/cart';

type Props = {
  product: Omit<CartLine, 'quantity'>;
  className?: string;
  label?: string;
};

export default function AddToCart({ product, className, label = 'Add to bag' }: Props) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      className={className ?? 'btn-gold px-4 py-2 text-sm'}
      onClick={() => {
        add(product);
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1600);
      }}
    >
      {added ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
      {added ? 'Added' : label}
    </button>
  );
}
