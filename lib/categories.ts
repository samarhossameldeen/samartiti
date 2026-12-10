export const CATEGORY_ORDER = ['Antiques', 'Souvenirs', 'Pardis', 'Clothes', 'Metals'] as const;
export type CategoryName = (typeof CATEGORY_ORDER)[number];

export function categorySlug(name: string): string {
  return name.toLowerCase();
}
