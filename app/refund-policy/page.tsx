import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/site';
import { getSettings } from '@/lib/settings';

export const metadata: Metadata = { title: 'Refunds and returns' };

export default async function RefundPolicyPage() {
  const settings = await getSettings();
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-display text-3xl text-sand">Refund and return policy</h1>
      <p className="mt-2 text-sm text-muted">Last updated 10 December 2026.</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted">
        <section>
          <h2 className="font-display text-lg text-gold">Change of mind</h2>
          <p className="mt-2">
            You can ask to return an unused piece within {site.returnWindowDays} days of delivery. It must come
            back in the condition you received it, in its original packaging. Return postage is paid by you
            unless the piece was faulty or we sent the wrong item.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-gold">Damaged or wrong</h2>
          <p className="mt-2">
            If a piece arrives damaged or is not what you ordered, write to us within 48 hours of delivery with
            a photo. We replace it or refund it in full, including the shipping you paid.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-gold">Not returnable</h2>
          <p className="mt-2">
            Personalised pieces, such as a cartouche made with your name, cannot be returned unless they are
            faulty.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-gold">How to start a return</h2>
          <p className="mt-2">
            Message us through the <Link href="/contact" className="text-sand underline">contact page</Link> with your
            order number (it starts with SM-) and a photo of the piece. We reply with the return address in
            Egypt and the next steps. Please do not send anything back before we confirm.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-gold">Refunds</h2>
          <p className="mt-2">
            Once the returned piece reaches us and is checked, we refund within 14 days to the same payment
            method you used. Your bank may take a few more days to show it. Duties and taxes charged by your
            country are not refundable by us.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg text-gold">Orders we cancel</h2>
          <p className="mt-2">
            If we cannot fulfil an order, we cancel it and refund it in full, including shipping.
          </p>
        </section>
      </div>
    </div>
  );
}
