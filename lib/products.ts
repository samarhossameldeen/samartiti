import { prisma } from './db';

export const CATEGORY_ORDER = ['Antiques', 'Souvenirs', 'Pardis', 'Clothes', 'Metals'] as const;

export async function listProducts() {
  return prisma.product.findMany({ where: { active: true }, orderBy: [{ featured: 'desc' }, { id: 'asc' }] });
}

export async function listCategories() {
  const rows = await prisma.product.groupBy({ by: ['category'], where: { active: true }, _count: { _all: true } });
  const counts = new Map(rows.map((r) => [r.category, r._count._all]));
  return CATEGORY_ORDER.filter((c) => counts.has(c)).map((c) => ({ name: c, count: counts.get(c) ?? 0 }));
}

export async function featuredProducts(limit = 4) {
  // One piece per category first, so the home row is not all from one category.
  const pool = await prisma.product.findMany({
    where: { active: true },
    orderBy: [{ featured: 'desc' }, { id: 'asc' }],
  });
  const seen = new Set<string>();
  const picked: typeof pool = [];
  for (const product of pool) {
    if (picked.length >= limit) break;
    if (seen.has(product.category)) continue;
    seen.add(product.category);
    picked.push(product);
  }
  for (const product of pool) {
    if (picked.length >= limit) break;
    if (!picked.includes(product)) picked.push(product);
  }
  return picked;
}

export async function productBySlug(slug: string) {
  return prisma.product.findUnique({ where: { slug } });
}

export async function productsByCategory(category: string) {
  return prisma.product.findMany({
    where: { active: true, category: { equals: category } },
    orderBy: { id: 'asc' },
  });
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || `item-${Date.now()}`;
}
