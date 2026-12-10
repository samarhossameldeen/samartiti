import type { Metadata } from 'next';
import ProductCard from '@/components/ProductCard';
import { listCategories, listProducts } from '@/lib/products';

export const metadata: Metadata = {
  title: 'All pieces',
  description: 'Every SAMARTITI piece, grouped by category.',
};

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([listProducts(), listCategories()]);

  const sections = categories
    .filter((category) => category.count > 0)
    .map((category) => ({
      name: category.name,
      items: products.filter((product) => product.category === category.name),
    }))
    .filter((section) => section.items.length > 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-sand">All pieces</h1>
      <p className="mt-2 text-sm text-muted">{products.length} pieces available</p>

      {sections.map((section) => (
        <section key={section.name} className="mt-12">
          <div className="flex items-baseline justify-between border-b border-ink-line pb-3">
            <h2 className="font-display text-2xl text-sand">{section.name}</h2>
            <span className="label-sm text-muted">{section.items.length} pieces</span>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {section.items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
