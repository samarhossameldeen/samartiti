'use server';

import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db';
import { getRates, isCurrency, convertFromEGP } from '@/lib/currency';

type CartLine = { id: number; quantity: number };

function orderNumber(): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `SM-${stamp}${rand}`;
}

export async function createOrder(formData: FormData) {
  const raw = String(formData.get('cart') ?? '[]');
  let lines: CartLine[] = [];
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      lines = parsed
        .map((line) => ({ id: Number(line?.id), quantity: Math.max(1, Math.min(20, Number(line?.quantity) || 1)) }))
        .filter((line) => Number.isFinite(line.id) && line.id > 0);
    }
  } catch {
    lines = [];
  }
  if (lines.length === 0) redirect('/checkout?error=empty');

  const fields = {
    customerName: String(formData.get('customerName') ?? '').trim(),
    customerEmail: String(formData.get('customerEmail') ?? '').trim().toLowerCase(),
    customerPhone: String(formData.get('customerPhone') ?? '').trim(),
    address: String(formData.get('address') ?? '').trim(),
    city: String(formData.get('city') ?? '').trim(),
    country: String(formData.get('country') ?? '').trim(),
    note: String(formData.get('note') ?? '').trim() || null,
  };

  if (!fields.customerName || !fields.customerEmail || !fields.customerPhone || !fields.address || !fields.city || !fields.country) {
    redirect('/checkout?error=fields');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.customerEmail)) {
    redirect('/checkout?error=email');
  }

  // Prices come from the database, never from the browser.
  const products = await prisma.product.findMany({
    where: { id: { in: lines.map((line) => line.id) }, active: true },
  });
  const priced = lines
    .map((line) => {
      const product = products.find((item) => item.id === line.id);
      if (!product) return null;
      return {
        productId: product.id,
        name: product.name,
        priceEGP: product.priceEGP,
        quantity: line.quantity,
      };
    })
    .filter((line): line is NonNullable<typeof line> => line !== null);

  if (priced.length === 0) redirect('/checkout?error=empty');

  const totalEGP = priced.reduce((sum, line) => sum + line.priceEGP * line.quantity, 0);
  const requested = String(formData.get('currency') ?? 'EGP');
  const currency = isCurrency(requested) ? requested : 'EGP';
  const { rates } = await getRates();
  const totalInCurrency = convertFromEGP(totalEGP, currency, rates);
  const number = orderNumber();

  await prisma.order.create({
    data: {
      number,
      ...fields,
      totalEGP,
      currency,
      fxRate: 1 / rates[currency],
      totalInCurrency,
      status: 'PENDING_PAYMENT',
      items: { create: priced },
    },
  });

  redirect(`/order/${number}`);
}
