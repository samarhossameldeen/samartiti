import type { Metadata } from 'next';
import CheckoutForm from '@/components/CheckoutForm';

export const metadata: Metadata = { title: 'Checkout' };

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-3xl text-sand">Checkout</h1>
      <p className="mt-2 text-sm text-muted">We ship worldwide from Cairo.</p>
      <div className="mt-8">
        <CheckoutForm error={error} />
      </div>
    </div>
  );
}
