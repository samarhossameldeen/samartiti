'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/db';

export async function joinTheList(formData: FormData) {
  const email = String(formData.get('email') ?? '').trim().toLowerCase();
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  if (!valid) redirect('/?list=invalid#join');

  try {
    await prisma.subscriber.upsert({
      where: { email },
      update: {},
      create: { email },
    });
  } catch {
    redirect('/?list=invalid#join');
  }

  revalidatePath('/admin');
  redirect('/?list=joined#join');
}
