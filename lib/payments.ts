import type { Order } from '@prisma/client';

/**
 * Payment provider plug-in point.
 *
 * The checkout creates the order and stops at PENDING_PAYMENT on purpose:
 * no provider is connected yet. When the provider is chosen (Paymob, Stripe,
 * or another card processor that accepts international cards), implement
 * startPayment() and call it from the order confirmation step.
 */
export type PaymentStart = {
  ok: boolean;
  redirectUrl?: string;
  message?: string;
};

export async function startPayment(_order: Order): Promise<PaymentStart> {
  return {
    ok: false,
    message: 'Online payment is not connected yet.',
  };
}

export const paymentProvider = process.env.PAYMENT_PROVIDER ?? 'none';
