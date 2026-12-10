import Link from 'next/link';
import ProductPhoto from './ProductPhoto';
import type { Product } from '@prisma/client';
import AddToCart from './AddToCart';
import Price from './Price';
import { copy } from '@/lib/copy';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card group overflow-hidden">
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-ink">
          <ProductPhoto
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-contain"
          />
        </div>
      </Link>
      <div className="space-y-2 p-4">
        <p className="text-xs uppercase tracking-widest text-muted">{product.category}</p>
        <Link href={`/product/${product.slug}`} className="block font-display text-base text-sand hover:text-gold">
          {product.name}
        </Link>
        <p className="text-sm text-muted">{copy.taglines[product.slug] ?? copy.product.taglineFallback}</p>
        <div className="flex items-center justify-between pt-1">
          <Price egp={product.priceEGP} className="text-gold" />
          <AddToCart
            product={{
              id: product.id,
              slug: product.slug,
              name: product.name,
              priceEGP: product.priceEGP,
              imageUrl: product.imageUrl,
            }}
          />
        </div>
      </div>
    </article>
  );
}
