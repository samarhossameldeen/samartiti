import type { MetadataRoute } from 'next';
import { prisma } from '@/lib/db';
import { CATEGORY_ORDER, categorySlug } from '@/lib/categories';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXTAUTH_URL ?? 'http://localhost:3000';
  const products = await prisma.product.findMany({ where: { active: true }, select: { slug: true, updatedAt: true } });

  const staticRoutes = ['', '/products', '/contact', '/terms', '/refund-policy', '/shipping'].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));

  const categoryRoutes = CATEGORY_ORDER.map((category) => ({
    url: `${base}/products/${categorySlug(category)}`,
    lastModified: new Date(),
  }));

  const productRoutes = products.map((product) => ({
    url: `${base}/product/${product.slug}`,
    lastModified: product.updatedAt,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
