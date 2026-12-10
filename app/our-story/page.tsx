import type { Metadata } from 'next';
import Link from 'next/link';
import { getSettings } from '@/lib/settings';

export const metadata: Metadata = { title: 'Our story' };

export default async function OurStoryPage() {
  const settings = await getSettings();

  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <p className="text-[11px] uppercase tracking-[0.3em] text-gold">The house of {settings.brandName}</p>
      <h1 className="mt-4 font-display text-4xl leading-tight text-sand">Not everything, not yet.</h1>
      <p className="mt-6 text-base leading-relaxed text-muted">
        A house of Egyptian pieces, being made slowly in Cairo. The doors open soon, and the first to know will be
        the ones on the list.
      </p>

      <div className="mt-12 space-y-10">
        <section>
          <h2 className="font-display text-2xl text-gold">By hand.</h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Every piece passes through someone&apos;s hands before it reaches yours. You can feel the difference.
            That is the whole reason we exist.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-gold">In Egypt.</h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Made where this work has always been made, by people whose families have done it for longer than any
            of us have been alive.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-gold">In small numbers.</h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Ten pieces we believe in, over a thousand we do not. When something is gone, it is gone.
          </p>
        </section>
      </div>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link href="/products" className="btn-gold">See the pieces</Link>
        <Link href="/contact" className="btn-ghost">Ask about a piece</Link>
      </div>
    </div>
  );
}
