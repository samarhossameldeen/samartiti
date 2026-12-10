# SAMARTITI

SAMARTITI is an online shop for modern Egyptian bazaar crafts: statues, papyrus, jewellery, textiles, clothing and accessories. Every piece is a contemporary, handcrafted-style item made for the shop, not an archaeological antiquity.

**Live site:** https://samartiti.onrender.com

## Stack

- Next.js 15 (App Router) with TypeScript and Tailwind CSS
- Prisma ORM
- Postgres (Neon) in production, SQLite for local development
- Deployed on Render as a free web service (`render.yaml`); `netlify.toml` is kept as an alternative host

## Features

- Catalogue with categories (Statues & Figures, Papyrus, Jewellery, Textiles, Clothing, Accessories, Beads, Alabaster); empty categories stay hidden
- Product pages with related pieces and a bag that survives a reload
- Cart and checkout flow with order confirmation pages
- Newsletter subscribe form and contact form
- Admin dashboard: add and edit pieces, upload photos, set prices and descriptions, delete a piece, and read subscribers, messages and orders
- Accounts: sign up, sign in, password reset
- Prices in EGP with USD and EUR display

## Images and prices

Product photos are AI-generated mock-ups of each piece, made for the shop and stored exactly as produced: the printed brand name and the MOCK marking inside each file are deliberate anti-theft protection and are never cropped out. Every piece is listed at price 0, which the site shows as "Price at opening" until a real price is set in the admin panel. Uploaded photos live in the database, so the app also runs on hosts with a read-only filesystem.

## Project layout

- `app/` routes: home, shop, product, cart and checkout, account, admin, auth, policy pages
- `components/` shared UI: header, footer, product card, cart drawer, currency switch
- `lib/` data access, auth, cart, currency, uploads, settings
- `prisma/` schema, seed and the local SQLite file
- `scripts/` environment and database-provider helpers
- `public/` icons and static assets

## Local development

```
npm install
npm run setup
npm run dev
```

Set `DATABASE_URL`, `NEXTAUTH_URL` and `NEXTAUTH_SECRET` in `.env` first; `npm run setup` creates the schema and seeds a few starter pieces.
