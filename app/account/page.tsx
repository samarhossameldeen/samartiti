import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db';
import { currentUser } from '@/lib/session';
import { formatDate, formatEGP } from '@/lib/money';

export const metadata: Metadata = { title: 'My account' };

export default async function AccountPage() {
  const user = await currentUser();
  if (!user) redirect('/signin?next=/account');

  const orders = await prisma.order.findMany({
    where: { customerEmail: user.email },
    orderBy: { createdAt: 'desc' },
    include: { items: true },
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-display text-3xl text-sand">My account</h1>
      <p className="mt-2 text-sm text-muted">
        {user.name ?? 'Signed in'} · {user.email}
      </p>

      {user.role === 'ADMIN' ? <Link href="/admin" className="btn-gold mt-5">Open store dashboard</Link> : null}

      <h2 className="mt-10 font-display text-xl text-sand">Your orders</h2>
      {orders.length === 0 ? (
        <p className="mt-3 text-sm text-muted">
          No orders yet. <Link href="/products" className="text-gold">Browse the collection</Link>
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {orders.map((order) => (
            <li key={order.id} className="card flex items-center justify-between p-4 text-sm">
              <div>
                <p className="text-sand">{order.number}</p>
                <p className="text-muted">{formatDate(order.createdAt)} · {order.items.length} items</p>
              </div>
              <div className="text-right">
                <p className="text-gold">{formatEGP(order.totalEGP)}</p>
                <p className="text-xs uppercase tracking-widest text-muted">{order.status.replace('_', ' ')}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
