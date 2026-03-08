// Section backgrounds - Edit these URLs to change section images
export type sectionBackgroundsType = typeof sectionBackgrounds;

export const sectionBackgrounds = {
  hero: {
    image: 'https://images.unsplash.com/photo-1570076065753-b8b20cb13351?w=1200&h=400&fit=crop',
    title: 'Welcome to Samartety',
    subtitle: 'Discover authentic ancient Egyptian treasures and beautiful Nefertiti statues',
  },
  nefertiti: {
    image: 'https://images.unsplash.com/photo-1579783902614-e3fb446b9c4f?w=1200&h=400&fit=crop',
    title: '✨ Nefertiti Collection ✨',
    subtitle: 'Beautiful handcrafted Nefertiti statues - The Queen of Egypt',
  },
  featuredProducts: {
    image: 'https://images.unsplash.com/photo-1564622506902-86f8a8e01e15?w=1200&h=400&fit=crop',
    title: 'Featured Products',
    subtitle: 'Handpicked treasures from our collection',
  },
  antiques: {
    image: 'https://images.unsplash.com/photo-1595432707802-6b2626ef1c91?w=1200&h=400&fit=crop',
    title: 'Antiques',
    subtitle: 'Authentic ancient artifacts and rare collectibles',
  },
  souvenirs: {
    image: 'https://images.unsplash.com/photo-1578898657980-35158b759b94?w=1200&h=400&fit=crop',
    title: 'Souvenirs',
    subtitle: 'Perfect gifts and memorable treasures from Egypt',
  },
  pardis: {
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1200&h=400&fit=crop',
    title: 'Pardis (Jewelry)',
    subtitle: 'Exquisite jewelry and accessories',
  },
  clothes: {
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=400&fit=crop',
    title: 'Clothing',
    subtitle: 'Traditional Egyptian garments and apparel',
  },
  metals: {
    image: 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=1200&h=400&fit=crop',
    title: 'Metal Sculptures',
    subtitle: 'Handcrafted brass and metal artwork',
  },
};

export function getSectionBackground(section: keyof typeof sectionBackgrounds) {
  return sectionBackgrounds[section];
}

export function updateSectionBackground(
  section: keyof typeof sectionBackgrounds,
  imageUrl: string
) {
  sectionBackgrounds[section].image = imageUrl;
}

