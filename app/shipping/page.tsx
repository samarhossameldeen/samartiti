import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/site';
import { getSettings } from '@/lib/settings';

export const metadata: Metadata = { title: 'Shipping and delivery' };

export default async function ShippingPage() {
  const settings = await getSettings();
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-display text-3xl text-sand">Shipping and delivery</h1>
      <p className="mt-2 text-sm text-muted">Last updated 10 December 2026.</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted">
        <section>
          <h2 className="font-display text-lg text-gold">Where we ship from</h2>
          <p className="mt-2">
            Every order is packed and dispatched from {site.city}, {site.country}. We ship worldwide.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-gold">Handling time</h2>
          <p className="mt-2">
            Orders are packed within two working days of payment clearing. If a piece needs longer, we tell you
            before you pay.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-gold">Delivery time and cost</h2>
          <p className="mt-2">
            Delivery time and shipping cost depend on the destination and the size of the piece. The exact
            figure is confirmed with your payment link before anything is charged, and it is also shown in
            your order confirmation email.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-gold">Tracking</h2>
          <p className="mt-2">
            When your parcel leaves Cairo we email the carrier and tracking number to the address on the
            order.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-gold">Customs, duties and taxes</h2>
          <p className="mt-2">
            Orders shipped outside Egypt may be charged import duty, VAT or a handling fee by your customs
            office or carrier. Those charges are yours and are not included in the price or shipping. We
            declare parcels accurately and cannot mark an order as a gift.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-gold">Wrong address</h2>
          <p className="mt-2">
            Tell us before dispatch if an address is wrong. Once a parcel is with the carrier, a change may not
            be possible, and a parcel returned to us as undeliverable can be resent at your cost.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-gold">Questions</h2>
          <p className="mt-2">
            Write to us through the <Link href="/contact" className="text-sand underline">contact page</Link> with your
            destination country and the piece you want, and we will confirm the shipping before you order.
          </p>
        </section>
      </div>
    </div>
  );
}
