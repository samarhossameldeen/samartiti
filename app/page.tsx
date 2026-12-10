import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Gem, Package, ShieldCheck } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { featuredProducts, listCategories } from '@/lib/products';
import { categorySlug } from '@/lib/categories';

export default async function HomePage() {
  const [featured, categories] = await Promise.all([featuredProducts(4), listCategories()]);

  return (
    <div>
      <section className="pattern-glow relative overflow-hidden border-b border-gold/15">
        <div className="pattern-grid absolute inset-0 opacity-60" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-gold">Egyptian artifacts and treasures</p>
            <h1 className="mt-4 font-display text-4xl leading-tight text-sand md:text-6xl">
              Ancient Egypt, <span className="text-gold">made to keep</span>
            </h1>
            <p className="mt-5 max-w-md text-base text-muted">
              Handcrafted papyrus, statues, jewellery and souvenirs, chosen piece by piece and shipped
              worldwide from Egypt.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="btn-gold">
                Shop the collection <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="btn-ghost">
                Talk to us
              </Link>
            </div>
            <ul className="mt-10 flex flex-wrap gap-6 text-sm text-muted">
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-gold" /> Authenticity checked
              </li>
              <li className="flex items-center gap-2">
                <Package className="h-4 w-4 text-gold" /> Worldwide shipping
              </li>
              <li className="flex items-center gap-2">
                <Gem className="h-4 w-4 text-gold" /> Hand-finished
              </li>
            </ul>
          </div>

          <div className="card relative flex aspect-4/5 w-full flex-col items-center justify-center gap-6 p-8 text-center">
            <Image
              src="/logo.svg"
              alt="SAMARTITI"
              width={220}
              height={220}
              priority
              className="h-44 w-44 rounded-full"
            />
            <div>
              <p className="font-display text-2xl tracking-[0.28em] text-gold">SAMARTITI</p>
              <p className="mt-3 text-sm text-muted">Ancient Egypt is closer than you think.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="font-display text-2xl text-sand">Featured pieces</h2>
          <Link href="/products" className="text-sm text-gold hover:text-gold-soft">
            View all
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="border-y border-gold/15 bg-ink-soft/60">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="mb-6 font-display text-2xl text-sand">Browse by category</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={`/products/${categorySlug(category.name)}`}
                className="card px-5 py-6 transition-colors hover:border-gold/50"
              >
                <p className="font-display text-lg text-gold">{category.name}</p>
                <p className="mt-1 text-sm text-muted">{category.count} pieces</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="card grid gap-6 p-8 md:grid-cols-3">
          <div>
            <h3 className="font-display text-lg text-gold">Shipped from Egypt</h3>
            <p className="mt-2 text-sm text-muted">
              Every order is packed and sent from Cairo, with tracking shared by email.
            </p>
          </div>
          <div>
            <h3 className="font-display text-lg text-gold">Made by hand</h3>
            <p className="mt-2 text-sm text-muted">
              Papyrus, stone and brass worked by craftspeople in Cairo and Luxor.
            </p>
          </div>
          <div>
            <h3 className="font-display text-lg text-gold">Questions welcome</h3>
            <p className="mt-2 text-sm text-muted">
              Ask about a piece before you buy, we answer every message.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
