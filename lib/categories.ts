export const CATEGORY_ORDER = [
  'Statues & Figures',
  'Papyrus',
  'Jewellery',
  'Home & Décor',
  'Textiles',
  'Clothing',
  'Bags',
  'Macramé',
] as const;

export type CategoryName = (typeof CATEGORY_ORDER)[number];

const SLUGS: Record<string, string> = {
  'Statues & Figures': 'statues-and-figures',
  'Papyrus': 'papyrus',
  'Jewellery': 'jewellery',
  'Home & Décor': 'home-and-decor',
  'Textiles': 'textiles',
  'Clothing': 'clothing',
  'Bags': 'bags',
  'Macramé': 'macrame',
};

export function categorySlug(name: string): string {
  return SLUGS[name] ?? name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}
