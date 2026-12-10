import type { Metadata } from 'next';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { listCategories, listProducts } from '@/lib/products';
import { categorySlug } from '@/lib/categories';

export const metadata: Metadata = {
  title: 'All pieces',
  description: 'Every SAMARTITI piece: statues, papyrus, jewellery, home décor and textiles, shipped from Cairo.',
};

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([listProducts(), listCategories()]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-3xl text-sand">All pieces</h1>
      <p className="mt-2 text-sm text-muted">{products.length} pieces available</p>

      <div className="mt-6 flex flex-wrap gap-2">
        <span className="rounded-full border border-gold bg-gold/10 px-4 py-2 text-sm text-gold">All</span>
        {categories.map((category) => (
          <Link
            key={category.name}
            href={`/products/${categorySlug(category.name)}`}
            className="rounded-full border border-ink-line px-4 py-2 text-sm text-sand/80 hover:border-gold hover:text-gold"
          >
            {category.name}
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
