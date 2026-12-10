import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/site';
import { getSettings } from '@/lib/settings';

export const metadata: Metadata = { title: 'Terms and conditions' };

export default async function TermsPage() {
  const settings = await getSettings();
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-display text-3xl text-sand">Terms and conditions</h1>
      <p className="mt-2 text-sm text-muted">Last updated 10 December 2026.</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted">
        <section>
          <h2 className="font-display text-lg text-gold">Who we are</h2>
          <p className="mt-2">
            {settings.brandName} is an online shop based in {site.city}, {site.country}, selling Egyptian artifacts,
            statues, jewellery and souvenirs. You can reach us through the{' '}
            <Link href="/contact" className="text-sand underline">contact page</Link>.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-gold">Orders</h2>
          <p className="mt-2">
            An order is an offer to buy. We confirm it by email once payment is received. If a piece turns out
            to be unavailable, we cancel that line and refund it in full.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-gold">Prices and currency</h2>
          <p className="mt-2">
            Prices are set in Egyptian pounds (EGP). US dollars and euros are shown for convenience, converted
            at the daily exchange rate we publish on the site. Your card is charged in the currency shown at
            checkout, and your bank may add its own conversion or foreign transaction fee.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-gold">Payment</h2>
          <p className="mt-2">
            Card payments are handled by our payment provider on its own secure pages. We never see or store
            your card number, expiry date or security code.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-gold">Shipping and returns</h2>
          <p className="mt-2">
            Delivery times, duties and the return window are set out in our{' '}
            <Link href="/shipping" className="text-sand underline">shipping and delivery policy</Link> and{' '}
            <Link href="/refund-policy" className="text-sand underline">refund and return policy</Link>, which
            form part of these terms.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-gold">Handmade pieces</h2>
          <p className="mt-2">
            Most pieces are made and finished by hand, so small differences in colour, size and finish are
            normal and are not defects.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-gold">Using the site</h2>
          <p className="mt-2">
            You agree not to misuse the site, attempt to access accounts that are not yours, or interfere with
            its normal operation. All text, photographs and designs on the site belong to {settings.brandName} and may
            not be reused without our written permission.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-gold">Liability and law</h2>
          <p className="mt-2">
            Nothing in these terms removes rights you have under mandatory consumer law in your country. These
            terms are governed by the laws of Egypt, and disputes are heard by the courts of {site.city}.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-gold">Changes</h2>
          <p className="mt-2">
            We may update these terms. The version published here at the time of your order is the one that
            applies to it.
          </p>
        </section>
      </div>
    </div>
  );
}
