import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { loadEnvFile } from 'node:process';

// tsx does not read .env files the way Next does, so load them here.
try {
  loadEnvFile('.env.local');
} catch {
  // no .env.local
}
try {
  loadEnvFile('.env');
} catch {
  // no .env
}

const prisma = new PrismaClient();

const products = [
  {
    "slug": "ancient-papyrus-manuscript",
    "name": "Ancient Papyrus Manuscript",
    "category": "Papyrus",
    "priceEGP": 120.0,
    "description": "Authentic reproduction of ancient Egyptian papyrus with hieroglyphic text. 12x16 inches",
    "imageUrl": "/images/products/ancient-papyrus-manuscript.jpg",
    "featured": false,
    "active": true
  },
  {
    "slug": "pharaoh-statue",
    "name": "Pharaoh Statue",
    "category": "Statues & Figures",
    "priceEGP": 150.0,
    "description": "Premium handcrafted pharaoh statue. 14 inches tall with golden details",
    "imageUrl": "",
    "featured": false,
    "active": false
  },
  {
    "slug": "horus-statue",
    "name": "Horus Statue",
    "category": "Statues & Figures",
    "priceEGP": 75.0,
    "description": "The falcon god - Symbol of the sky and protection. 8 inches resin statue with gold accents",
    "imageUrl": "/images/products/horus-statue.jpg",
    "featured": true,
    "active": true
  },
  {
    "slug": "egyptian-papyrus-paper",
    "name": "Egyptian Papyrus Paper",
    "category": "Papyrus",
    "priceEGP": 35.0,
    "description": "Handmade traditional papyrus with Egyptian scenes. 12x16 inches - Perfect souvenir",
    "imageUrl": "/images/products/egyptian-papyrus-paper.jpg",
    "featured": true,
    "active": true
  },
  {
    "slug": "great-sphinx-model",
    "name": "Great Sphinx Model",
    "category": "Statues & Figures",
    "priceEGP": 65.0,
    "description": "Replica of the famous Giza sphinx. 6 inches sand-colored resin with detailed features",
    "imageUrl": "/images/products/great-sphinx-model.jpg",
    "featured": true,
    "active": true
  },
  {
    "slug": "cleopatra-bust",
    "name": "Cleopatra Bust",
    "category": "Statues & Figures",
    "priceEGP": 88.0,
    "description": "The legendary queen. 9 inches marble finish with intricate crown and jewelry details",
    "imageUrl": "",
    "featured": true,
    "active": false
  },
  {
    "slug": "ankh-necklace",
    "name": "Ankh Necklace",
    "category": "Jewellery",
    "priceEGP": 45.0,
    "description": "The key of life - Gold-plated brass with chain. Symbol of eternal life and rebirth",
    "imageUrl": "",
    "featured": true,
    "active": false
  },
  {
    "slug": "scarab-beetle-amulet",
    "name": "Scarab Beetle Amulet",
    "category": "Jewellery",
    "priceEGP": 28.0,
    "description": "Symbol of resurrection and protection. Green stone with silver backing. Pocket size",
    "imageUrl": "/images/products/scarab-beetle-amulet.jpg",
    "featured": true,
    "active": true
  },
  {
    "slug": "personalized-cartouche",
    "name": "Personalized Cartouche",
    "category": "Jewellery",
    "priceEGP": 55.0,
    "description": "Your name in Egyptian hieroglyphics. Stone or papyrus options. Unique personalized gift",
    "imageUrl": "",
    "featured": true,
    "active": false
  },
  {
    "slug": "eye-of-horus-pendant",
    "name": "Eye of Horus Pendant",
    "category": "Jewellery",
    "priceEGP": 38.0,
    "description": "Wedjat eye symbol of protection and healing. Silver-plated with chain",
    "imageUrl": "/images/products/eye-of-horus-pendant.jpg",
    "featured": false,
    "active": true
  },
  {
    "slug": "lapis-lazuli-scarab",
    "name": "Lapis Lazuli Scarab",
    "category": "Jewellery",
    "priceEGP": 65.0,
    "description": "Premium scarab carved from lapis lazuli stone. Authentic Egyptian design",
    "imageUrl": "",
    "featured": false,
    "active": false
  },
  {
    "slug": "anubis-statue",
    "name": "Anubis Statue",
    "category": "Statues & Figures",
    "priceEGP": 95.0,
    "description": "The jackal god of mummification. 10 inches black resin with hieroglyphic base",
    "imageUrl": "/images/products/anubis-statue.jpg",
    "featured": true,
    "active": true
  },
  {
    "slug": "brass-ankh-symbol",
    "name": "Brass Ankh Symbol",
    "category": "Jewellery",
    "priceEGP": 42.0,
    "description": "Decorative brass ankh for home display. 8 inches tall with golden finish",
    "imageUrl": "",
    "featured": false,
    "active": false
  },
  {
    "slug": "copper-scarab-sculpture",
    "name": "Copper Scarab Sculpture",
    "category": "Statues & Figures",
    "priceEGP": 78.0,
    "description": "Handcrafted copper scarab beetle. Polished finish, 6 inches",
    "imageUrl": "",
    "featured": false,
    "active": false
  },
  {
    "slug": "gold-plated-cartouche",
    "name": "Gold-plated Cartouche",
    "category": "Jewellery",
    "priceEGP": 125.0,
    "description": "Premium gold-plated cartouche with your hieroglyphic name. Desk showpiece",
    "imageUrl": "",
    "featured": true,
    "active": false
  },
  {
    "slug": "egyptian-cotton-t-shirt",
    "name": "Egyptian Cotton T-Shirt",
    "category": "Clothing",
    "priceEGP": 32.0,
    "description": "Premium Egyptian cotton with hieroglyphic print. Available in S-XL",
    "imageUrl": "",
    "featured": false,
    "active": false
  },
  {
    "slug": "classic-nefertiti-bust",
    "name": "Classic Nefertiti Bust",
    "category": "Statues & Figures",
    "priceEGP": 85.0,
    "description": "12 inches tall - Premium quality stone finish. Handcrafted with meticulous attention to authentic Egyptian details.",
    "imageUrl": "/images/products/classic-nefertiti-bust.jpg",
    "featured": true,
    "active": true
  },
  {
    "slug": "golden-nefertiti-statue",
    "name": "Golden Nefertiti Statue",
    "category": "Statues & Figures",
    "priceEGP": 145.0,
    "description": "16 inches - Gold-plated finish with crown details. A luxury piece perfect for any display.",
    "imageUrl": "",
    "featured": true,
    "active": false
  },
  {
    "slug": "deluxe-nefertiti-full-figure",
    "name": "Deluxe Nefertiti Full Figure",
    "category": "Statues & Figures",
    "priceEGP": 195.0,
    "description": "20 inches - Complete statue with ornate details throughout. Stunning for any home décor or museum.",
    "imageUrl": "",
    "featured": true,
    "active": false
  },
  {
    "slug": "pharaoh-gold-robe",
    "name": "Pharaoh Gold Robe",
    "category": "Clothing",
    "priceEGP": 85.0,
    "description": "Traditional-inspired Egyptian robe with gold embroidery. Luxury costume piece",
    "imageUrl": "",
    "featured": false,
    "active": false
  },
  {
    "slug": "cleopatra-dress",
    "name": "Cleopatra Dress",
    "category": "Clothing",
    "priceEGP": 95.0,
    "description": "Elegant Egyptian-inspired dress with pleated details. Perfect for events",
    "imageUrl": "",
    "featured": false,
    "active": false
  }
];

const categories: { name: string; slug: string; position: number }[] = [
  { name: 'Statues & Figures', slug: 'statues-and-figures', position: 0 },
  { name: 'Papyrus', slug: 'papyrus', position: 1 },
  { name: 'Jewellery', slug: 'jewellery', position: 2 },
  { name: 'Home & Décor', slug: 'home-and-decor', position: 3 },
  { name: 'Textiles', slug: 'textiles', position: 4 },
  { name: 'Clothing', slug: 'clothing', position: 5 },
  { name: 'Bags', slug: 'bags', position: 6 },
  { name: 'Macramé', slug: 'macrame', position: 7 },
];

const settings: { key: string; value: string }[] = [
  { key: 'brandName', value: 'SAMARTITI' },
  { key: 'brandLine', value: 'Egyptian pieces, made in Egypt. Shipped from Cairo.' },
  { key: 'footerEmail', value: process.env.SITE_EMAIL ?? '' },
  { key: 'xHandle', value: '@samartitieg' },
  { key: 'shipsLine', value: 'Ships from Cairo' },
  { key: 'questionsLine', value: 'Questions welcome' },
];

async function main() {
  for (const category of categories) {
    await prisma.category.upsert({
      where: { name: category.name },
      update: {},
      create: { ...category },
    });
  }
  console.log(`seeded ${categories.length} categories`);

  for (const setting of settings) {
    await prisma.setting.upsert({
      where: { key: setting.key },
      update: {},
      create: { ...setting },
    });
  }
  console.log(`seeded ${settings.length} settings`);

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: { ...product },
      create: { ...product },
    });
  }
  console.log(`seeded ${products.length} products`);

  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (email && password) {
    const passwordHash = await bcrypt.hash(password, 10);
    await prisma.user.upsert({
      where: { email: email.toLowerCase() },
      update: { role: 'ADMIN' },
      create: {
        email: email.toLowerCase(),
        name: process.env.ADMIN_NAME ?? 'Store owner',
        passwordHash,
        role: 'ADMIN',
      },
    });
    console.log(`admin ready: ${email}`);
  } else {
    console.log('no ADMIN_EMAIL/ADMIN_PASSWORD set, skipped admin user');
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
