'use server';

import bcrypt from 'bcryptjs';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db';
import { clientKey, rateLimit } from '@/lib/rate-limit';

export async function createAccount(formData: FormData) {
  const key = await clientKey('signup');
  if (!rateLimit(key, 5, 60 * 60 * 1000).ok) redirect('/signup?error=slow');

  const name = String(formData.get('name') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim().toLowerCase();
  const password = String(formData.get('password') ?? '');

  if (!name || !email || password.length < 8 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    redirect('/signup?error=invalid');
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) redirect('/signup?error=exists');

  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.user.create({ data: { name, email, passwordHash, role: 'USER' } });

  redirect('/signin?created=1');
}
