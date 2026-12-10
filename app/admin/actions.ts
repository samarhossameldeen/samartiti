'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { unlink } from 'node:fs/promises';
import path from 'node:path';
import { prisma } from '@/lib/db';
import { requireAdmin } from '@/lib/session';
import { saveUpload } from '@/lib/uploads';
import { slugify } from '@/lib/products';
import { CATEGORY_ORDER } from '@/lib/categories';

function refreshAdmin() {
  revalidatePath('/admin');
  revalidatePath('/');
  revalidatePath('/products');
}

export async function saveProduct(formData: FormData) {
  await requireAdmin();

  const id = Number(formData.get('id') ?? 0);
  const name = String(formData.get('name') ?? '').trim();
  const category = String(formData.get('category') ?? '');
  const priceEGP = Number(formData.get('priceEGP') ?? 0);
  const description = String(formData.get('description') ?? '').trim();
  const featured = formData.get('featured') === 'on';
  const active = formData.get('active') === 'on';
  const imageUrlField = String(formData.get('imageUrl') ?? '').trim();

  if (!name || !description || !Number.isFinite(priceEGP) || priceEGP <= 0) {
    redirect('/admin?tab=products&error=fields');
  }
  if (!(CATEGORY_ORDER as readonly string[]).includes(category)) {
    redirect('/admin?tab=products&error=category');
  }

  const upload = await saveUpload(formData.get('image') as File | null);
  const imageUrl = upload.ok ? upload.url : imageUrlField;

  if (id > 0) {
    await prisma.product.update({
      where: { id },
      data: { name, category, priceEGP, description, featured, active, imageUrl },
    });
  } else {
    const base = slugify(name);
    let slug = base;
    let suffix = 1;
    while (await prisma.product.findUnique({ where: { slug } })) {
      slug = `${base}-${suffix++}`;
    }
    await prisma.product.create({
      data: { slug, name, category, priceEGP, description, featured, active, imageUrl },
    });
  }

  refreshAdmin();
  redirect('/admin?tab=products&saved=1');
}

export async function deleteProduct(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get('id') ?? 0);
  if (id > 0) {
    const ordered = await prisma.orderItem.count({ where: { productId: id } });
    if (ordered > 0) {
      await prisma.product.update({ where: { id }, data: { active: false } });
    } else {
      await prisma.product.delete({ where: { id } });
    }
  }
  refreshAdmin();
  redirect('/admin?tab=products&deleted=1');
}

export async function uploadMedia(formData: FormData) {
  await requireAdmin();
  const result = await saveUpload(formData.get('file') as File | null);
  if (!result.ok) redirect(`/admin?tab=media&error=${encodeURIComponent(result.error)}`);
  revalidatePath('/admin');
  redirect('/admin?tab=media&uploaded=1');
}

export async function deleteMedia(formData: FormData) {
  await requireAdmin();
  const url = String(formData.get('url') ?? '');
  if (url.startsWith('/uploads/')) {
    const name = path.basename(url);
    try {
      await unlink(path.join(process.cwd(), 'public', 'uploads', name));
    } catch {
      // file already gone
    }
  }
  revalidatePath('/admin');
  redirect('/admin?tab=media&deleted=1');
}

export async function setOrderStatus(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get('id') ?? '');
  const status = String(formData.get('status') ?? '');
  const allowed = ['PENDING_PAYMENT', 'PAID', 'SHIPPED', 'DELIVERED', 'CANCELLED'];
  if (id && allowed.includes(status)) {
    await prisma.order.update({ where: { id }, data: { status } });
  }
  revalidatePath('/admin');
  redirect('/admin?tab=orders');
}

export async function markMessageHandled(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get('id') ?? '');
  const handled = formData.get('handled') === '1';
  if (id) await prisma.contactMessage.update({ where: { id }, data: { handled } });
  revalidatePath('/admin');
  redirect('/admin?tab=messages');
}
