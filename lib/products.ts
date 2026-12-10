import { prisma } from './db';
import { listCategoryRows } from './categories';

export async function listProducts() {
  return prisma.product.findMany({ where: { active: true }, orderBy: [{ featured: 'desc' }, { id: 'asc' }] });
}

export async function listCategories() {
  const [rows, counts] = await Promise.all([
    listCategoryRows(),
    prisma.product.groupBy({ by: ['category'], where: { active: true }, _count: { _all: true } }),
  ]);
  const map = new Map(counts.map((r) => [r.category, r._count._all]));
  return rows.map((row) => ({ name: row.name, slug: row.slug, count: map.get(row.name) ?? 0 }));
}

export async function firstPieces(limit = 4) {
  // The home row shows the statues only, so it never mixes categories.
  return prisma.product.findMany({
    where: { active: true, category: 'Statues & Figures' },
    orderBy: [{ featured: 'desc' }, { id: 'asc' }],
    take: limit,
  });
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
