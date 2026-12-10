import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { featuredProducts, listCategories } from '@/lib/products';
import { getSettings } from '@/lib/settings';
import { joinTheList } from './subscribe-action';

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ list?: string }>;
}) {
  const [featured, categories, settings, params] = await Promise.all([
    featuredProducts(4),
    listCategories(),
    getSettings(),
    searchParams,
  ]);

  const joined = params.list === 'joined';
  const invalid = params.list === 'invalid';

  return (
    <div>
      <div className="border-b border-ink-line bg-ink-soft/80 py-2 text-center text-[10px] uppercase tracking-[0.3em] text-gold">
        Opening soon · Cairo
      </div>

      <section className="pattern-glow relative overflow-hidden border-b border-ink-line">
        <div className="pattern-grid absolute inset-0 opacity-60" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-gold">Made in Egypt · Opening soon</p>
            <h1 className="mt-5 font-display text-4xl leading-[1.05] text-sand md:text-6xl">
              Ancient Egypt, closer than <span className="text-gold">you think.</span>
            </h1>
            <p className="mt-5 max-w-md text-base text-muted">
              A house of Egyptian pieces, being made slowly in Cairo.
            </p>

            <p className="mt-8 text-[11px] uppercase tracking-[0.28em] text-gold">Opening soon</p>
            <p className="mt-3 max-w-md text-base text-muted">
              The doors open soon — and the first to know will be the ones on the list.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#join" className="btn-gold">
                Join the list <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/our-story" className="btn-ghost">
                Our story
              </Link>
            </div>

            <ul className="mt-10 grid gap-5 text-sm text-muted sm:grid-cols-2">
              <li>
                <p className="text-sand">Made by hand</p>
                <p className="mt-1 text-muted">Chosen one at a time</p>
              </li>
              <li>
                <p className="text-sand">Small numbers</p>
                <p className="mt-1 text-muted">When it&apos;s gone, it&apos;s gone</p>
              </li>
            </ul>
          </div>

          <div className="relative w-full">
            <Image
              src="/queen-hero.jpg"
              alt={`The house of ${settings.brandName}`}
              width={1440}
              height={1440}
              priority
              unoptimized
              className="h-auto w-full rounded-2xl"
            />
            <p className="mt-4 text-center text-[10px] uppercase tracking-[0.28em] text-muted">
              The house of {settings.brandName} · Opening soon
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <p className="text-[11px] uppercase tracking-[0.3em] text-gold">What we can tell you</p>
        <h2 className="mt-4 font-display text-3xl text-sand">Not everything, not yet.</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="font-display text-xl text-gold">By hand.</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Every piece passes through someone&apos;s hands before it reaches yours. You can feel the difference.
              That is the whole reason we exist.
            </p>
          </div>
          <div>
            <h3 className="font-display text-xl text-gold">In Egypt.</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Made where this work has always been made, by people whose families have done it for longer than any
              of us have been alive.
            </p>
          </div>
          <div>
            <h3 className="font-display text-xl text-gold">In small numbers.</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Ten pieces we believe in, over a thousand we do not. When something is gone, it is gone.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-ink-line bg-ink-soft/60">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="mb-6 flex items-end justify-between">
            <p className="text-[11px] uppercase tracking-[0.3em] text-gold">First pieces</p>
            <Link href="/products" className="text-sm text-gold hover:text-gold-soft">
              All pieces
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <Link key={product.id} href={`/product/${product.slug}`} className="card group overflow-hidden">
                <div className="relative aspect-square overflow-hidden bg-ink">
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    unoptimized={product.imageUrl.startsWith('/uploads/')}
                    className="object-contain"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[10px] uppercase tracking-widest text-muted">{product.category}</p>
                  <p className="mt-1 font-display text-lg text-sand group-hover:text-gold">{product.name}</p>
                  <p className="mt-1 text-sm text-gold">Price at opening</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-3xl text-sand">The first collection</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {['Something gold', 'Something carved', 'Something to wear close'].map((line) => (
            <div key={line} className="card px-6 py-10">
              <span className="block h-1.5 w-1.5 rounded-full bg-gold" />
              <p className="mt-4 font-display text-xl text-sand">{line}</p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.28em] text-muted">Coming soon</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.22em] text-muted">
          {categories.map((category) => (
            <Link key={category.slug} href={`/products/${category.slug}`} className="hover:text-gold">
              {category.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-ink-line bg-ink-soft/60">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <p className="mb-6 text-[11px] uppercase tracking-[0.3em] text-gold">Browse by category</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/products/${category.slug}`}
                className="card px-5 py-6 transition-colors hover:border-gold/60"
              >
                <p className="font-display text-lg text-sand">{category.name}</p>
                <p className="mt-1 text-sm text-muted">
                  {category.count === 0
                    ? 'Opening soon'
                    : `${category.count} ${category.count === 1 ? 'piece' : 'pieces'}`}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="card grid gap-6 p-8 md:grid-cols-2">
          <div>
            <h3 className="font-display text-lg text-gold">{settings.shipsLine}</h3>
            <p className="mt-2 text-sm text-muted">Every order is packed and sent from Egypt.</p>
          </div>
          <div>
            <h3 className="font-display text-lg text-gold">{settings.questionsLine}</h3>
            <p className="mt-2 text-sm text-muted">Ask about a piece before you buy.</p>
          </div>
        </div>
      </section>

      <section id="join" className="border-y border-ink-line bg-maroon/60">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl text-sand">Be first through the door.</h2>
            <p className="mt-3 text-sm text-muted">
              One letter when we open, and one when there is news worth your time. Nothing else.
            </p>
          </div>
          <div>
            <form action={joinTheList} className="flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                name="email"
                required
                placeholder="Your email address"
                aria-label="Your email address"
                className="field flex-1"
              />
              <button type="submit" className="btn-gold whitespace-nowrap">Join the list</button>
            </form>
            {joined ? (
              <p className="mt-3 alert-ok px-4 py-3 text-sm">You&apos;re on the list. We&apos;ll write when the doors open.</p>
            ) : null}
            {invalid ? (
              <p className="mt-3 alert-error px-4 py-3 text-sm">That email address doesn&apos;t look right. Try again?</p>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  );
}
