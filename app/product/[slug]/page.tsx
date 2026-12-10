import type { Metadata } from 'next';
import Link from 'next/link';
import ProductPhoto from '@/components/ProductPhoto';
import { notFound } from 'next/navigation';
import { Package, ShieldCheck } from 'lucide-react';
import AddToCart from '@/components/AddToCart';
import { priceLabel } from '@/lib/money';
import { copy } from '@/lib/copy';
import Price from '@/components/Price';
import { productBySlug, productsByCategory } from '@/lib/products';
import { categoryByName } from '@/lib/categories';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await productBySlug(slug);
  if (!product) return { title: 'Piece not found' };
  return { title: product.name, description: product.description || copy.product.taglineFallback };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await productBySlug(slug);
  if (!product || !product.active) notFound();

  const [related, category] = await Promise.all([
    productsByCategory(product.category).then((items) => items.filter((item) => item.id !== product.id).slice(0, 3)),
    categoryByName(product.category),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link href={category ? `/products/${category.slug}` : '/products'} className="text-sm text-muted hover:text-gold">
        ← {product.category}
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-ink-line">
          <ProductPhoto
            src={product.imageUrl}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="md:self-center">
          <p className="eyebrow text-gold">{product.category}</p>
          <h1 className="mt-3 font-display text-sand">{product.name}</h1>
          <p className="mt-4 text-2xl text-gold"><Price egp={product.priceEGP} /></p>
          <p className="mt-5 leading-relaxed text-muted">{product.description || copy.product.taglineFallback}</p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <AddToCart
              product={{
                id: product.id,
                slug: product.slug,
                name: product.name,
                priceEGP: product.priceEGP,
                imageUrl: product.imageUrl,
              }}
              className="btn-gold px-6 py-3"
              label="Add to bag"
            />
            <Link href="/checkout" className="btn-ghost">
              Checkout
            </Link>
          </div>

          <ul className="mt-8 space-y-3 text-sm text-muted">
            <li className="flex items-center gap-2">
              <Package className="h-4 w-4 text-gold" /> Ships from Cairo
            </li>
          </ul>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="mt-14">
          <h2 className="mb-5 font-display text-sand">More from {product.category}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <Link key={item.id} href={`/product/${item.slug}`} className="card flex items-center gap-4 p-3 hover:border-gold/60">
                <div className="relative h-[100px] w-20 shrink-0 overflow-hidden rounded-lg border border-ink-line">
                  <ProductPhoto
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm text-sand">{item.name}</p>
                  <p className="mt-1 text-sm text-gold">{priceLabel(item.priceEGP)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
