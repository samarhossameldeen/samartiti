# SAMARTITI

Samar Titi's shop for Egyptian pieces. The full code: the site, the admin panel, the bag and checkout.

## Running the site on your own computer

1. Download the code: on the repo page on GitHub press the green **Code** button, then **Download ZIP**.
2. Unzip the file (right-click → Extract All) anywhere, for example on the Desktop.
3. Open **Terminal** (on Windows: search for PowerShell and open it) and type:
   ```
   cd Desktop/samartiti
   npm install
   npm run setup
   npm run dev
   ```
   - `npm install` downloads everything the site needs (once, it takes a minute or two).
   - `npm run setup` prepares the local database and adds the eight starter pieces.
   - `npm run dev` starts the site.
4. Open the browser at: **http://localhost:3000**

### Admin panel
- Link: **http://localhost:3000/admin**
- Email: `admin@samartiti.local`
- Password: `samartiti123`

From the panel you can edit pieces, upload photos, change prices and descriptions, delete a piece, and see subscribers, messages and orders.

### Notes
- Everything stays on your own computer. Photos and orders are stored in a local database called `prisma/dev.db`.
- To start from scratch: delete `prisma/dev.db` and run `npm run setup` again.
- Prices are set from the panel. Any piece with a price of zero shows "Price at opening" on the site.
- In the cloud version the site uses Postgres automatically (taken from `DATABASE_URL`), so nothing needs changing.

## Deployment
- Live hosting: Render (free web service) — `render.yaml` describes the service.
- Database: Neon (free Postgres) — the connection string lives in the environment variables of the service: `DATABASE_URL`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`.
- `netlify.toml` is kept as a second option for hosting on Netlify's free plan, with the same environment variables plus `ADMIN_EMAIL`, `ADMIN_PASSWORD` and `ADMIN_NAME`.
