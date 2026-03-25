# Lumie & Friends — heylumie.org

Where feelings glow. A premium children's brand selling printable emotional intelligence activity bundles, featuring Lumie, Nixie, and Bramble from the magical Glowwood.

## Tech Stack

- **Next.js 16** (App Router, Turbopack)
- **TypeScript**
- **Tailwind CSS v4**
- **shadcn/ui**
- **Stripe** — checkout sessions for product purchases
- **Resend** — transactional email (email signup + contact form)
- **lucide-react** — icons

## Setup

### 1. Clone & install

```bash
npm install
```

### 2. Environment variables

Copy `.env.example` to `.env.local` and fill in your keys:

```bash
cp .env.example .env.local
```

```env
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
RESEND_API_KEY=re_...
NEXT_PUBLIC_SITE_URL=https://heylumie.org
```

**If keys are missing:**
- Stripe: the Buy button will show an error message
- Resend: emails are logged to the console instead

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Build for production

```bash
npm run build
npm start
```

## Project Structure

```
app/
  page.tsx              — Home page
  shop/
    page.tsx            — Shop listing with category filters
    [slug]/page.tsx     — Product detail + Stripe checkout
  characters/page.tsx   — Character profiles (Lumie, Nixie, Bramble)
  about/page.tsx        — Brand story and mission
  contact/page.tsx      — Contact form
  success/page.tsx      — Post-purchase success page
  api/
    checkout/route.ts   — Creates Stripe Checkout Session
    email-signup/route.ts — Email list signup via Resend
    contact/route.ts    — Contact form handler via Resend

components/
  Navbar.tsx            — Sticky nav with mobile menu
  Footer.tsx            — Footer with social links
  CharacterCard.tsx     — Character display card
  ProductCard.tsx       — Product grid card
  BuyButton.tsx         — Client-side Stripe checkout button
  EmailSignup.tsx       — Email signup form

lib/
  products.ts           — Product catalog + helpers
  characters.ts         — Character data + helpers
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, characters, email signup, featured products |
| `/shop` | Product grid with category filters |
| `/shop/[slug]` | Product detail + buy button |
| `/characters` | Full character profiles with expandable sections |
| `/about` | Brand story, mission, values |
| `/contact` | Contact form |
| `/success` | Post-purchase success page |

## Deploy to Vercel

Push to GitHub and import the repo in Vercel. Add the environment variables in the Vercel dashboard. The `vercel.json` config handles the rest.

## Design System

- **Primary bg:** `#0d1117` (deep forest night)
- **Gold:** `#f5c842`
- **Teal:** `#4ecdc4`
- **Purple:** `#b48ee8`
- **Opal:** `#d4b8e0`
- **Fonts:** Nunito (headings, 700/800) + Inter (body, 400/500)
