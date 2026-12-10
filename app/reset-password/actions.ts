'use server';

import bcrypt from 'bcryptjs';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db';
import { clientKey, rateLimit } from '@/lib/rate-limit';

export async function resetPassword(formData: FormData) {
  const token = String(formData.get('token') ?? '');
  const password = String(formData.get('password') ?? '');
  const key = await clientKey('reset', token.slice(0, 8));
  const limited = rateLimit(key, 6, 15 * 60 * 1000);
  if (!limited.ok) redirect(`/reset-password?token=${token}&error=slow`);
  if (password.length < 8) redirect(`/reset-password?token=${token}&error=short`);

  const record = await prisma.passwordResetToken.findUnique({ where: { token } });
  if (!record || record.usedAt || record.expiresAt < new Date()) {
    redirect('/reset-password?error=invalid');
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.$transaction([
    prisma.user.update({ where: { id: record.userId }, data: { passwordHash } }),
    prisma.passwordResetToken.update({ where: { id: record.id }, data: { usedAt: new Date() } }),
  ]);

  redirect('/signin?created=0&reset=1');
}
