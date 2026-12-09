# 2M WOMEN ACCESSORIES — Women's accessories store

Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 + SQLite (built-in `node:sqlite`) + Zod. Arabic, RTL, mobile first.

## Run locally
Requires **Node.js 22.13+** (for the built-in SQLite module).

```bash
npm install
cp .env.example .env.local      # set your WhatsApp number
npm run dev                     # http://localhost:3000
npm test                        # unit + service tests
npm run build && npm start      # production
```
The database file (`data/store.db`) is created and seeded with 24 products on first run.

## Environment variables
| Name | Purpose |
|---|---|
| `DATABASE_PATH` | SQLite file path (default `./data/store.db`) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number, international digits only, e.g. `2010xxxxxxxx` |
| `NEXT_PUBLIC_SITE_URL` | Public URL for metadata |

## Pages
`/` home · `/shop` search + filters (type, price, offers, sort, pagination) · `/product/[slug]` gallery, colors, quantity, add to cart, order on WhatsApp · `/cart` · `/checkout` · `/order/[number]?t=…` confirmation · `/about` (+ shipping/returns) · `/contact`.

## API
- `GET /api/products?q=&category=&minPrice=&maxPrice=&onSale=1&sort=` live search
- `POST /api/orders` validates with Zod, re-prices from the DB (client prices are ignored), checks stock in a transaction, returns order number + private token
- `POST /api/contact` saves a message
Both POST endpoints are same-origin only and rate limited.

## Product photos
Products ship with vector illustrations (sharp on every screen). To use real photos, put URLs in the product's `images` column (JSON array, up to 4: main, close-up, side, lifestyle) and add the host to `images.remotePatterns` in `next.config.ts`. Photos then replace the illustrations everywhere automatically.

## Editing products
Edit `lib/catalog-data.ts` and delete `data/store.db` to reseed, or edit the `products` table directly.

## Deploy
- **VPS / Railway / Render (simplest, keeps SQLite):** `npm ci && npm run build && npm start`, mount a persistent volume on `data/`.
- **Vercel:** serverless has no persistent disk, so move the DB to Postgres (Supabase/Neon) first; the queries live only in `server/` and `lib/db.ts`.

## Not included yet
Admin dashboard for orders/products, online card payments (Paymob/Fawry), real newsletter sending, order emails/SMS.
