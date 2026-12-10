# Backend Implementation TODO
Current Progress: 0/21 steps complete

## 1. Setup & Dependencies (0/4)
- [ ] Add backend dependencies to package.json
- [ ] Create .env.local with placeholder env vars
- [ ] Run `npm install`
- [ ] Create prisma/ directory and schema.prisma

## 2. Database & Prisma (0/5)
- [ ] `npx prisma generate`
- [ ] Create Neon Postgres DB (free tier)
- [ ] Update DATABASE_URL in .env
- [ ] `npx prisma db push`
- [ ] Create seed.ts and seed DB with products data

## 3. API Routes (0/5)
- [ ] app/api/products/route.ts (GET/POST/PUT/DELETE)
- [ ] app/api/categories/route.ts (GET)
- [ ] app/api/orders/route.ts (POST)
- [ ] app/api/checkout/route.ts (Stripe session)

## 4. Authentication (0/4)
- [ ] app/api/auth/[...nextauth]/route.ts
- [ ] Update middleware.ts or layout for protected routes
- [ ] Real signin/signup pages

## 5. Frontend Integration & Testing (0/3)
- [ ] Update all product pages to use API fetches
- [ ] Update checkout with Stripe Elements
- [ ] Admin CRUD UI

## Next Step: Dependencies setup
