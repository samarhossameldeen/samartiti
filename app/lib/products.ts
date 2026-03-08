// Product data structure - Edit this file to manage all products
export interface Product {
  id: number;
  name: string;
  category: 'Antiques' | 'Souvenirs' | 'Pardis' | 'Clothes' | 'Metals';
  price: number;
  description: string;
  image: string; // emoji or icon
  featured: boolean;
}

export const products: Product[] = [
  // ANTIQUES CATEGORY
  {
    id: 1,
    name: 'Ancient Papyrus Manuscript',
    category: 'Antiques',
    price: 120,
    description: 'Authentic reproduction of ancient Egyptian papyrus with hieroglyphic text. 12x16 inches',
    image: '📜',
    featured: false,
  },
  {
    id: 2,
    name: 'Pharaoh Statue',
    category: 'Antiques',
    price: 150,
    description: 'Premium handcrafted pharaoh statue. 14 inches tall with golden details',
    image: '👑',
    featured: false,
  },

  // SOUVENIRS CATEGORY (Featured Products)
  {
    id: 201,
    name: 'Horus Statue',
    category: 'Souvenirs',
    price: 75,
    description: 'The falcon god - Symbol of the sky and protection. 8 inches resin statue with gold accents',
    image: '🦅',
    featured: true,
  },
  {
    id: 204,
    name: 'Egyptian Papyrus Paper',
    category: 'Souvenirs',
    price: 35,
    description: 'Handmade traditional papyrus with Egyptian scenes. 12x16 inches - Perfect souvenir',
    image: '📜',
    featured: true,
  },
  {
    id: 206,
    name: 'Great Sphinx Model',
    category: 'Souvenirs',
    price: 65,
    description: 'Replica of the famous Giza sphinx. 6 inches sand-colored resin with detailed features',
    image: '🦁',
    featured: true,
  },
  {
    id: 208,
    name: 'Cleopatra Bust',
    category: 'Souvenirs',
    price: 88,
    description: 'The legendary queen. 9 inches marble finish with intricate crown and jewelry details',
    image: '👑',
    featured: true,
  },

  // PARDIS (Jewelry/Accessories) CATEGORY
  {
    id: 202,
    name: 'Ankh Necklace',
    category: 'Pardis',
    price: 45,
    description: 'The key of life - Gold-plated brass with chain. Symbol of eternal life and rebirth',
    image: '✨',
    featured: true,
  },
  {
    id: 205,
    name: 'Scarab Beetle Amulet',
    category: 'Pardis',
    price: 28,
    description: 'Symbol of resurrection and protection. Green stone with silver backing. Pocket size',
    image: '🪲',
    featured: true,
  },
  {
    id: 207,
    name: 'Personalized Cartouche',
    category: 'Pardis',
    price: 55,
    description: 'Your name in Egyptian hieroglyphics. Stone or papyrus options. Unique personalized gift',
    image: '🔮',
    featured: true,
  },
  {
    id: 209,
    name: 'Eye of Horus Pendant',
    category: 'Pardis',
    price: 38,
    description: 'Wedjat eye symbol of protection and healing. Silver-plated with chain',
    image: '👁️',
    featured: false,
  },
  {
    id: 210,
    name: 'Lapis Lazuli Scarab',
    category: 'Pardis',
    price: 65,
    description: 'Premium scarab carved from lapis lazuli stone. Authentic Egyptian design',
    image: '🪲',
    featured: false,
  },

  // METALS CATEGORY
  {
    id: 203,
    name: 'Anubis Statue',
    category: 'Metals',
    price: 95,
    description: 'The jackal god of mummification. 10 inches black resin with hieroglyphic base',
    image: '🐕',
    featured: true,
  },
  {
    id: 211,
    name: 'Brass Ankh Symbol',
    category: 'Metals',
    price: 42,
    description: 'Decorative brass ankh for home display. 8 inches tall with golden finish',
    image: '✨',
    featured: false,
  },
  {
    id: 212,
    name: 'Copper Scarab Sculpture',
    category: 'Metals',
    price: 78,
    description: 'Handcrafted copper scarab beetle. Polished finish, 6 inches',
    image: '🪲',
    featured: false,
  },
  {
    id: 213,
    name: 'Gold-plated Cartouche',
    category: 'Metals',
    price: 125,
    description: 'Premium gold-plated cartouche with your hieroglyphic name. Desk showpiece',
    image: '🔮',
    featured: false,
  },

  // CLOTHES CATEGORY
  {
    id: 301,
    name: 'Egyptian Cotton T-Shirt',
    category: 'Clothes',
    price: 32,
    description: 'Premium Egyptian cotton with hieroglyphic print. Available in S-XL',
    image: '👕',
    featured: false,
  },

  // NEFERTITI COLLECTION (Home page featured products)
  {
    id: 101,
    name: 'Classic Nefertiti Bust',
    category: 'Souvenirs',
    price: 85,
    description: '12 inches tall - Premium quality stone finish. Handcrafted with meticulous attention to authentic Egyptian details.',
    image: '👑',
    featured: true,
  },
  {
    id: 102,
    name: 'Golden Nefertiti Statue',
    category: 'Souvenirs',
    price: 145,
    description: '16 inches - Gold-plated finish with crown details. A luxury piece perfect for any display.',
    image: '💎',
    featured: true,
  },
  {
    id: 103,
    name: 'Deluxe Nefertiti Full Figure',
    category: 'Souvenirs',
    price: 195,
    description: '20 inches - Complete statue with ornate details throughout. Stunning for any home décor or museum.',
    image: '🏺',
    featured: true,
  },
  {
    id: 302,
    name: 'Pharaoh Gold Robe',
    category: 'Clothes',
    price: 85,
    description: 'Traditional-inspired Egyptian robe with gold embroidery. Luxury costume piece',
    image: '👔',
    featured: false,
  },
  {
    id: 303,
    name: 'Cleopatra Dress',
    category: 'Clothes',
    price: 95,
    description: 'Elegant Egyptian-inspired dress with pleated details. Perfect for events',
    image: '👗',
    featured: false,
  },

  // EDITABLE PRODUCTS - ONE PER CATEGORY (Owner Only)
  {
    id: 501,
    name: 'Editable Antique Item',
    category: 'Antiques',
    price: 199,
    description: 'Special editable product - Upload your custom antique image here',
    image: 'https://via.placeholder.com/300x300?text=Antique+Product&bg=D2691E&fg=FFFFFF',
    featured: false,
  },
  {
    id: 502,
    name: 'Editable Souvenir Item',
    category: 'Souvenirs',
    price: 89,
    description: 'Special editable souvenir - Add your custom image here',
    image: 'https://via.placeholder.com/300x300?text=Souvenir+Product&bg=F59E0B&fg=FFFFFF',
    featured: false,
  },
  {
    id: 503,
    name: 'Editable Jewelry Item',
    category: 'Pardis',
    price: 149,
    description: 'Special editable jewelry - Upload your custom jewelry image here',
    image: 'https://via.placeholder.com/300x300?text=Jewelry+Product&bg=A78BFA&fg=FFFFFF',
    featured: false,
  },
  {
    id: 504,
    name: 'Editable Clothing Item',
    category: 'Clothes',
    price: 59,
    description: 'Special editable clothing - Add your custom garment image here',
    image: 'https://via.placeholder.com/300x300?text=Clothing+Product&bg=EC4899&fg=FFFFFF',
    featured: false,
  },
  {
    id: 505,
    name: 'Editable Metal Item',
    category: 'Metals',
    price: 179,
    description: 'Special editable metal sculpture - Upload your custom metal art image here',
    image: 'https://via.placeholder.com/300x300?text=Metal+Product&bg=6B7280&fg=FFFFFF',
    featured: false,
  },
];

export function getProductsByCategory(category: string): Product[] {
  if (category.toLowerCase() === 'all') {
    return products;
  }
  return products.filter((p) => p.category === category);
}

export function getAllProducts(): Product[] {
  return products;
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProductById(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}
