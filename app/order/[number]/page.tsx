import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/db';
import { formatDate, formatEGP } from '@/lib/money';
import ClearCartOnMount from '@/components/ClearCartOnMount';

export const metadata: Metadata = { title: 'Order' };

export default async function OrderPage({ params }: { params: Promise<{ number: string }> }) {
  const { number } = await params;
  const order = await prisma.order.findUnique({ where: { number }, include: { items: true } });
  if (!order) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <ClearCartOnMount />
      <p className="text-xs uppercase tracking-[0.3em] text-gold">Order received</p>
      <h1 className="mt-3 font-display text-3xl text-sand">Thank you, {order.customerName.split(' ')[0]}</h1>
      <p className="mt-2 text-sm text-muted">
        Order <span className="text-gold">{order.number}</span> was placed on {formatDate(order.createdAt)}.
      </p>

      <div className="card mt-8 p-6">
        <h2 className="font-display text-lg text-gold">What happens next</h2>
        <p className="mt-2 text-sm text-muted">
          Online card payment is not connected yet, so nothing has been charged. We will email a secure
          payment link to {order.customerEmail} within one working day, then ship to:
        </p>
        <p className="mt-3 text-sm text-sand">
          {order.address}, {order.city}, {order.country}
          <br />
          {order.customerPhone}
        </p>
      </div>

      <div className="card mt-6 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-ink text-left text-xs uppercase tracking-widest text-muted">
            <tr>
              <th className="px-4 py-3">Piece</th>
              <th className="px-4 py-3">Qty</th>
              <th className="px-4 py-3 text-right">Price</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item) => (
              <tr key={item.id} className="border-t border-ink-line">
                <td className="px-4 py-3 text-sand">{item.name}</td>
                <td className="px-4 py-3 text-muted">{item.quantity}</td>
                <td className="px-4 py-3 text-right text-gold">{formatEGP(item.priceEGP * item.quantity)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-ink-line">
              <td className="px-4 py-3 text-muted" colSpan={2}>Total</td>
              <td className="px-4 py-3 text-right text-gold">{formatEGP(order.totalEGP)}</td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="mt-8 flex gap-3">
        <Link href="/products" className="btn-ghost">Keep browsing</Link>
        <Link href="/contact" className="btn-gold">Ask a question</Link>
      </div>
    </div>
  );
}
