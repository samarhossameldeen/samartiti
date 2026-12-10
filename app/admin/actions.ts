'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { unlink } from 'node:fs/promises';
import path from 'node:path';
import { prisma } from '@/lib/db';
import { requireAdmin } from '@/lib/session';
import { saveUpload } from '@/lib/uploads';
import { slugify } from '@/lib/products';
import { listCategoryRows } from '@/lib/categories';
import { DEFAULT_SETTINGS, SETTING_FIELDS } from '@/lib/settings';

function refreshAdmin() {
  revalidatePath('/admin');
  revalidatePath('/');
  revalidatePath('/products');
  revalidatePath('/', 'layout');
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
  const categoryRows = await listCategoryRows();
  if (!categoryRows.some((row) => row.name === category)) {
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
      await unlink(path.join(process.cwd(), 'uploads', name));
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

export async function saveCategory(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get('id') ?? 0);
  const name = String(formData.get('name') ?? '').trim();
  if (!id || !name) redirect('/admin?tab=categories&error=fields');

  const current = await prisma.category.findUnique({ where: { id } });
  if (!current) redirect('/admin?tab=categories&error=missing');

  if (name !== current.name) {
    const clash = await prisma.category.findUnique({ where: { name } });
    if (clash) redirect('/admin?tab=categories&error=name-taken');
    await prisma.$transaction([
      prisma.category.update({ where: { id }, data: { name } }),
      prisma.product.updateMany({ where: { category: current.name }, data: { category: name } }),
    ]);
  }

  refreshAdmin();
  revalidatePath('/admin', 'layout');
  redirect('/admin?tab=categories&saved=1');
}

export async function moveCategory(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get('id') ?? 0);
  const direction = String(formData.get('direction') ?? '');
  if (!id || !['up', 'down'].includes(direction)) redirect('/admin?tab=categories&error=fields');

  const rows = await listCategoryRows();
  const index = rows.findIndex((row) => row.id === id);
  const target = direction === 'up' ? index - 1 : index + 1;
  if (index < 0 || target < 0 || target >= rows.length) {
    redirect('/admin?tab=categories&saved=1');
  }

  const reordered = [...rows];
  const [moved] = reordered.splice(index, 1);
  reordered.splice(target, 0, moved);
  await prisma.$transaction(
    reordered.map((row, position) => prisma.category.update({ where: { id: row.id }, data: { position } })),
  );

  refreshAdmin();
  revalidatePath('/admin', 'layout');
  redirect('/admin?tab=categories&saved=1');
}

export async function saveSettings(formData: FormData) {
  await requireAdmin();
  const entries = SETTING_FIELDS.map((field) => {
    const raw = String(formData.get(field.key) ?? '').trim();
    return [field.key, raw] as const;
  });

  if (!entries.find(([key]) => key === 'brandName')?.[1]) {
    redirect('/admin?tab=settings&error=brand-name-empty');
  }

  for (const [key, value] of entries) {
    const fallback = DEFAULT_SETTINGS[key];
    const finalValue = value || fallback;
    await prisma.setting.upsert({
      where: { key },
      update: { value: finalValue },
      create: { key, value: finalValue },
    });
  }

  refreshAdmin();
  revalidatePath('/admin', 'layout');
  redirect('/admin?tab=settings&saved=1');
}
