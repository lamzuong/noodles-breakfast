# Noodles Breakfast — Website Plan

A 2-page food catalog website. Customers browse menu + prices and tap a button to call. Admin manages the menu. No cart, no online payment.

## Goals

- Show the menu (photo, name, description, price) on a single public page.
- Let a customer tap a button to call the shop (`tel:` link).
- Let the owner add / edit / remove menu items on an admin page.
- Ship to Vercel with minimal moving parts.

## Non-Goals

- Online ordering, cart, checkout, payments.
- Multi-shop / multi-user / roles.
- Reviews, ratings, delivery tracking.
- More than 2 languages.

## Languages

Bilingual: **Vietnamese (default) + English**. A language toggle in the header switches between them; choice persists in a cookie. Currency stays VND in both languages.

- UI strings (buttons, labels, footer) live in `messages/vi.json` and `messages/en.json`.
- Menu item `name` and `description` are stored per-language in the DB (see schema).
- Shop settings `name`, `address`, `hours` are stored per-language; `phone` is shared.
- Use `next-intl` for routing + message loading. Routes: `/` (Vietnamese) and `/en` (English).

## Design

Reference mockups live at `C:\Users\ADMIN\Desktop\design-noodles\` (5 PNGs: Customer Page, Customer Dish Details, Admin Login, Admin Dashboard, Admin Create Dish).

- **Fonts**: Playfair Display (headings, serif) + Inter (body, sans).
- **Colors**: `#fff8f0` warm cream background, `#d32f2f` red accent (buttons, prices), `#2d2418` dark brown (footer, text).
- **Image storage**: AWS S3 bucket, served via S3 public URL or CloudFront.

## Pages

### Customer (public)

1. **`/`** — landing. Header nav (Trang chủ / Thực đơn / Giới thiệu / Liên hệ), language toggle, call-to-order button. Hero with food photo + shop info. Menu grid (3 cols desktop, 1 col mobile). Footer.
2. **`/thuc-don/[slug]`** — dish detail. Breadcrumb, large image, tags, VI + EN name, price, availability dot, description, 3 info cards (prep time / ingredient / calories), optional size selector (Nhỏ/Vừa/Lớn with per-size price), big call button showing phone number, related dishes.
3. **`/gioi-thieu`** — About (stub for MVP).
4. **`/lien-he`** — Contact (stub for MVP).

### Admin (protected)

1. **`/admin/login`** — single password field, signed cookie on success.
2. **`/admin`** — menu table (thumb, VI+EN name, VI+EN description, price, availability badge, edit/delete icons) with pagination + shop settings form (VI/EN name, VI/EN address, phone, VI/EN hours).
3. **`/admin/dishes/new`** — create dish form (image upload to S3, VI+EN name, VI+EN description, price with optional size-variants toggle, sort order, availability, optional prep time / ingredient / calories).
4. **`/admin/dishes/[id]/edit`** — same form prefilled.

## Data Model

Use Neon Postgres from the Vercel Marketplace (simple, free tier, fits SQL well).

```
menu_items
  id            uuid pk
  slug          text unique        -- URL slug, e.g. "pho-bo-tai"
  name_vi       text
  name_en       text
  description_vi text
  description_en text
  price_vnd     integer            -- base price (used when no sizes)
  sizes         jsonb              -- nullable; [{ label_vi, label_en, price_vnd }] or null
  image_url     text               -- S3 URL
  tags          text[]             -- e.g. {"bestseller","pho","beef"} — UI maps to localized labels
  prep_time_min integer            -- nullable
  ingredient_vi text               -- nullable
  ingredient_en text               -- nullable
  calories_kcal integer            -- nullable
  available     boolean default true
  sort_order    integer default 0
  created_at    timestamptz
  updated_at    timestamptz

shop_settings (singleton row, id = 1)
  id            int pk
  name_vi       text
  name_en       text
  address_vi    text
  address_en    text
  hours_vi      text               -- free-form, e.g. "6:00 – 11:00"
  hours_en      text               -- free-form, e.g. "6am – 11am"
  phone         text               -- E.164, shared across languages
  updated_at    timestamptz
```

The admin editor shows both language fields side-by-side for every translatable field.

## Repository layout (monorepo)

```
noodles-breakfast/
  apps/
    customer/      Next.js 16  — public site              (port 3000)
    admin/         Next.js 16  — admin dashboard          (port 3001)
    api/           Express 4 + Drizzle — REST API         (port 4000)
  packages/
    shared/        TypeScript types + utils (@noodles/shared)
```

- **Workspaces**: npm workspaces + **Turborepo** for task orchestration (`npm run dev` starts all three).
- **Data ownership**: only `api` talks to the database and S3. Both frontends hit `api` over HTTP.
- **Shared types**: `MenuItem`, `ShopSettings`, `formatVnd` live in `@noodles/shared`; imported by all three apps.
- **CORS**: `api` allows `http://localhost:3000` + `http://localhost:3001` in dev; real origins in prod.

## Tech stack

- **Frontends**: Next.js 16 (App Router + Turbopack), Tailwind CSS v4, Playfair Display + Inter via `next/font`.
- **Backend**: Express 4, TypeScript, Drizzle ORM + `@neondatabase/serverless`, `jsonwebtoken` for admin auth, Zod for input validation.
- **Database**: Neon Postgres (Vercel Marketplace). Two branches: `dev` and `main` (prod).
- **Images**: AWS S3, presigned-URL upload flow issued by `api`.
- **Auth**: admin submits password to `POST /api/auth/login`; api signs JWT; frontend stores as httpOnly cookie; middleware on admin routes verifies.
- **Deployment**: three separate Vercel projects (customer / admin / api), each pointed at its own subdirectory.

## API surface (first cut)

```
Public
  GET    /health
  GET    /api/menu                 → { items }
  GET    /api/menu/:slug           → dish detail
  GET    /api/shop                 → shop settings

Admin (JWT required)
  POST   /api/auth/login           → sets cookie
  POST   /api/auth/logout
  GET    /api/admin/menu           → all items incl. unavailable
  POST   /api/admin/menu           → create
  PATCH  /api/admin/menu/:id
  DELETE /api/admin/menu/:id
  PATCH  /api/admin/shop
  POST   /api/admin/upload-url     → presigned S3 PUT URL
```

## Environment Variables

- `DATABASE_URL` — Neon pooled connection string (auto-provisioned).
- `DATABASE_URL_UNPOOLED` — Neon direct connection (for migrations).
- `ADMIN_PASSWORD` — plain password for owner login.
- `AUTH_SECRET` — random 32-byte string for signing the cookie JWT.
- `S3_BUCKET` — bucket name, e.g. `noodles-breakfast-images`.
- `S3_REGION` — e.g. `ap-southeast-1`.
- `S3_ACCESS_KEY_ID` — IAM access key with put-object on the bucket.
- `S3_SECRET_ACCESS_KEY` — paired secret.
- `S3_PUBLIC_URL_BASE` — e.g. `https://noodles-breakfast-images.s3.ap-southeast-1.amazonaws.com`.

## File layout (per app)

```
apps/customer/
  src/
    app/
      layout.tsx             # async — fetches shop, wraps header/footer
      page.tsx               # async — fetches menu + shop
      thuc-don/[slug]/page.tsx   # TODO — dish detail
      gioi-thieu/page.tsx        # TODO — about stub
      lien-he/page.tsx           # TODO — contact stub
    components/
      site-header.tsx
      site-footer.tsx
      hero.tsx
      menu-section.tsx
      menu-card.tsx
    lib/
      api.ts                 # fetch helpers (getMenu, getShop, getDishBySlug)
  next.config.ts             # turbopack.root pointed at monorepo root

apps/admin/
  src/
    app/
      page.tsx               # landing → /login
      login/page.tsx         # TODO — password form
      (auth)/
        layout.tsx           # TODO — JWT check
        page.tsx             # TODO — dashboard (menu table + shop settings)
        dishes/new/page.tsx  # TODO — create dish form
        dishes/[id]/edit/page.tsx  # TODO — edit dish
    lib/
      api.ts                 # TODO — authenticated fetch helpers

apps/api/
  src/
    server.ts                # Express bootstrap, CORS, routes
    routes/
      menu.ts                # GET /api/menu, /api/menu/:slug
      shop.ts                # GET /api/shop
      auth.ts                # TODO — login/logout
      admin-menu.ts          # TODO — protected CRUD
      admin-shop.ts          # TODO — protected settings
      upload.ts              # TODO — S3 presign
    data/
      mock.ts                # current static data (replaced by db/ next)
    db/                      # TODO — Drizzle schema + client
    middleware/
      auth.ts                # TODO — JWT verification
  tsconfig.json

packages/shared/
  src/
    index.ts
    menu.ts                  # MenuItem, DishSize types
    shop.ts                  # ShopSettings type
    money.ts                 # formatVnd
```

## Phased Implementation

1. **Scaffold** — `create-next-app`, Tailwind, shadcn, Vercel link, Neon provision, run schema.
2. **Customer page** — hardcoded menu first, then wire to DB. Test the `tel:` button on mobile.
3. **Admin auth** — login page, middleware, cookie handling.
4. **Admin menu editor** — CRUD for `menu_items`, Blob image upload.
5. **Shop settings** — edit name / phone / address / hours; customer page reads from DB.
6. **Polish** — responsive check, loading states, empty states, Lighthouse pass.
7. **Deploy** — production domain, set env vars, smoke test the call button on a real phone.

## Open Questions

Answer these before implementation starts — they're cheap to decide now and expensive to change later.

1. **Shop phone number** — what number goes on the Call button?
2. **Shop name** — exact wording for the hero? ("Noodles Breakfast" / a Vietnamese name?)
3. **Admin password** — who picks it? (Assumed: owner sets it once via env var.)
4. **Domain** — use a `.vercel.app` URL, or bring a custom domain?
5. **Image requirement** — is a photo mandatory for each menu item, or optional with a placeholder?
6. **Default language** — confirmed Vietnamese default + English toggle? Or English default?
