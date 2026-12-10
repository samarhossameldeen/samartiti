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
    "priceEGP": 0,
    "description": "A painted papyrus scene, framed in gold.",
    "imageUrl": "/images/products/ancient-papyrus-manuscript.jpg",
    "featured": false,
    "active": true
  },
  {
    "slug": "horus-statue",
    "name": "Horus Statue",
    "category": "Statues & Figures",
    "priceEGP": 0,
    "description": "A gold falcon, standing on its decorated base.",
    "imageUrl": "/images/products/horus-statue.jpg",
    "featured": true,
    "active": true
  },
  {
    "slug": "egyptian-papyrus-paper",
    "name": "Egyptian Papyrus Paper",
    "category": "Papyrus",
    "priceEGP": 0,
    "description": "A painted papyrus, rolled open on deep red cloth.",
    "imageUrl": "/images/products/egyptian-papyrus-paper.jpg",
    "featured": true,
    "active": true
  },
  {
    "slug": "great-sphinx-model",
    "name": "Great Sphinx Model",
    "category": "Statues & Figures",
    "priceEGP": 0,
    "description": "The sphinx at rest, in warm sand tones.",
    "imageUrl": "/images/products/great-sphinx-model.jpg",
    "featured": true,
    "active": true
  },
  {
    "slug": "scarab-beetle-amulet",
    "name": "Scarab Beetle Amulet",
    "category": "Jewellery",
    "priceEGP": 0,
    "description": "A scarab in deep blue and gold, on a velvet cushion.",
    "imageUrl": "/images/products/scarab-beetle-amulet.jpg",
    "featured": true,
    "active": true
  },
  {
    "slug": "eye-of-horus-pendant",
    "name": "Eye of Horus Pendant",
    "category": "Jewellery",
    "priceEGP": 0,
    "description": "The eye of Horus on a fine gold chain.",
    "imageUrl": "/images/products/eye-of-horus-pendant.jpg",
    "featured": false,
    "active": true
  },
  {
    "slug": "anubis-statue",
    "name": "Anubis Statue",
    "category": "Statues & Figures",
    "priceEGP": 0,
    "description": "Anubis in black and gold, seated on a plinth.",
    "imageUrl": "/images/products/anubis-statue.jpg",
    "featured": true,
    "active": true
  },
  {
    "slug": "classic-nefertiti-bust",
    "name": "Classic Nefertiti Bust",
    "category": "Statues & Figures",
    "priceEGP": 0,
    "description": "Nefertiti in blue and gold, on a dark marble base.",
    "imageUrl": "/images/products/classic-nefertiti-bust.jpg",
    "featured": true,
    "active": true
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
  { key: 'brandLine', value: 'Made in Egypt. Chosen one piece at a time.' },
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
