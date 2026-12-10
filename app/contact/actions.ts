'use server';

import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db';

export async function sendMessage(formData: FormData) {
  const name = String(formData.get('name') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim().toLowerCase();
  const message = String(formData.get('message') ?? '').trim();

  if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    redirect('/contact?error=1');
  }

  await prisma.contactMessage.create({
    data: { name, email, message: message.slice(0, 4000) },
  });

  redirect('/contact?sent=1');
}
