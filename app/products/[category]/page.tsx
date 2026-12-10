import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { productsByCategory } from '@/lib/products';
import { CATEGORY_ORDER, categorySlug } from '@/lib/categories';

type Props = { params: Promise<{ category: string }> };

function resolveCategory(slug: string): string | undefined {
  return CATEGORY_ORDER.find((category) => categorySlug(category) === slug.toLowerCase());
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const name = resolveCategory(category);
  return {
    title: name ?? 'Category',
    description: name ? `${name} from SAMARTITI, shipped from Egypt.` : undefined,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const name = resolveCategory(category);
  if (!name) notFound();

  const products = await productsByCategory(name);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <Link href="/products" className="text-sm text-muted hover:text-gold">
        ← All pieces
      </Link>
      <h1 className="mt-3 font-display text-3xl text-sand">{name}</h1>
      <p className="mt-2 text-sm text-muted">{products.length === 0 ? 'No pieces in this category yet.' : `${products.length} ${products.length === 1 ? 'piece' : 'pieces'} available`}</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {products.length === 0 ? (
        <div className="card mt-8 px-6 py-10 text-center">
          <p className="font-display text-lg text-sand">Nothing here yet</p>
          <p className="mt-2 text-sm text-muted">This category is part of the shop and will fill up as pieces are added.</p>
          <Link href="/products" className="mt-5 inline-block text-sm text-gold hover:text-gold-soft">
            Browse all pieces
          </Link>
        </div>
      ) : null}
    </div>
  );
}
