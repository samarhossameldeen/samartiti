import Link from 'next/link';
import ProductPhoto from './ProductPhoto';
import type { Product } from '@prisma/client';
import AddToCart from './AddToCart';
import Price from './Price';
import { copy } from '@/lib/copy';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card group flex h-full flex-col overflow-hidden">
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-ink">
          <ProductPhoto
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover"
          />
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        <p className="label-sm text-muted">{product.category}</p>
        <Link href={`/product/${product.slug}`} className="block font-display text-base text-sand hover:text-gold">
          {product.name}
        </Link>
        <p className="text-xs text-muted sm:text-sm">{product.description || copy.product.taglineFallback}</p>
        <div className="mt-auto pt-3">
          <Price egp={product.priceEGP} className="text-sm text-gold" />
          <AddToCart
            product={{
              id: product.id,
              slug: product.slug,
              name: product.name,
              priceEGP: product.priceEGP,
              imageUrl: product.imageUrl,
            }}
            className="btn-gold mt-3 w-full justify-center"
          />
        </div>
      </div>
    </article>
  );
}
