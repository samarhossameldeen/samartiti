'use server';

import { randomBytes } from 'node:crypto';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db';
import { clientKey, rateLimit } from '@/lib/rate-limit';

export async function requestReset(formData: FormData) {
  const email = String(formData.get('email') ?? '').trim().toLowerCase();
  const key = await clientKey('forgot', email);
  const limited = rateLimit(key, 5, 15 * 60 * 1000);
  if (!limited.ok) redirect('/forgot-password?sent=1');

  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (user) {
      const token = randomBytes(32).toString('hex');
      await prisma.passwordResetToken.create({
        data: { token, userId: user.id, expiresAt: new Date(Date.now() + 60 * 60 * 1000) },
      });
    }
  }

  // Always the same answer, so the form never reveals which emails have accounts.
  redirect('/forgot-password?sent=1');
}
