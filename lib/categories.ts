import { prisma } from './db';

export type Category = { id: number; name: string; slug: string; position: number };

/** Fallback slugs so a product saved under a category that was later removed still gets a URL. */
const SLUGS: Record<string, string> = {
  'Statues & Figures': 'statues-and-figures',
  Papyrus: 'papyrus',
  Jewellery: 'jewellery',
  'Jewellery & Accessories': 'jewellery-accessories',
  'Home & Décor': 'home-and-decor',
  Textiles: 'textiles',
  Clothing: 'clothing',
  Bags: 'bags',
  Macramé: 'macrame',
};

export function categorySlug(name: string): string {
  return SLUGS[name] ?? name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

/** The categories in the order the owner set, straight from the database. */
export async function listCategoryRows(): Promise<Category[]> {
  return prisma.category.findMany({ orderBy: [{ position: 'asc' }, { id: 'asc' }] });
}

export async function categoryBySlug(slug: string): Promise<Category | null> {
  return prisma.category.findUnique({ where: { slug: slug.toLowerCase() } });
}

export async function categoryByName(name: string): Promise<Category | null> {
  return prisma.category.findUnique({ where: { name } });
}

export async function categoryNames(): Promise<string[]> {
  const rows = await listCategoryRows();
  return rows.map((row) => row.name);
}
