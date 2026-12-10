import type { Metadata } from 'next';
import Link from 'next/link';
import { getSettings } from '@/lib/settings';

export const metadata: Metadata = { title: 'Privacy' };

export default async function PrivacyPage() {
  const settings = await getSettings();

  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="font-display text-3xl text-sand">Privacy</h1>
      <p className="mt-2 text-sm text-muted">Last updated 10 December 2026.</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted">
        <section>
          <h2 className="font-display text-lg text-gold">What we collect</h2>
          <p className="mt-2">
            When you join the list we keep your email address. When you order we keep the name, email address,
            phone number and delivery address you give us, and what you ordered.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-gold">Why we keep it</h2>
          <p className="mt-2">
            To send the one letter when the shop opens, to answer your messages, and to pack and send your order.
            Nothing else.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-gold">Who sees it</h2>
          <p className="mt-2">
            Only {settings.brandName} and the people who pack and deliver your order. We do not sell your details
            and we do not pass them to anyone for advertising.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-gold">What the site stores on your device</h2>
          <p className="mt-2">
            Your bag and the currency you picked, so they are still there when you come back. Nothing else is
            tracked.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-gold">Asking us to delete it</h2>
          <p className="mt-2">
            Write to us through the <Link href="/contact" className="text-sand underline">contact page</Link> and we
            will remove your email address and any details we hold, unless we still need them to finish an order.
          </p>
        </section>
      </div>
    </div>
  );
}
