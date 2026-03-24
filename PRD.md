# PRD: heylumie.org — Lumie & Friends Website

## Overview
Full product website for Lumie & Friends, a children's digital media brand focused on emotional wellness and neurodivergent kids. Characters: Lumie (dragon-firefly, gold/teal), Nixie (aquatic sprite, opal iridescent), Bramble (hedgehog-tree spirit, brown/green). World: The Glowwood.

Domain: heylumie.org
Brand vibe: Warm, magical, bioluminescent forest night — soft jewel tones, glowing accents, cozy and wonder-filled. Bluey-style 3D chibi aesthetic.

---

## Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS + shadcn/ui
- **Payments:** Stripe (Checkout Sessions for one-time purchases)
- **Email capture:** Resend API + simple form (store emails in a JSON file or Supabase free tier)
- **Hosting:** Vercel (configured for deployment)
- **Font:** Google Fonts — "Nunito" for headings (rounded, friendly), "Inter" for body

---

## Pages

### 1. Home (`/`)
- Hero section: Full-width animated gradient background (deep forest night, bioluminescent blues/golds/purples). Headline: "Where feelings glow." Subheadline: "Lumie & Friends helps kids understand their emotions through magical stories and activities."
- Three character cards: Lumie, Nixie, Bramble — each with name, type (Glowling / Tidesprite / Thornling), and a one-line personality description
- "Meet the Glowwood" CTA button → scrolls to characters section
- Email signup strip: "Be first to know when new adventures arrive" → email input + submit
- Featured products section (3 cards)
- Social links strip: Instagram, Facebook, TikTok, YouTube, Pinterest

### 2. Shop (`/shop`)
- Product grid with filtering (All / Activity Bundles / Sticker Sheets / Coloring Pages / Story PDFs)
- Each product card: image, name, price, short description, "Add to Cart" button
- Stripe Checkout integration

### 3. Product Detail (`/shop/[slug]`)
- Large product image
- Name, price, description
- "What's included" bullet list
- "Buy Now" → Stripe Checkout

### 4. Characters (`/characters`)
- Full page for each of the three characters
- Name, type, personality, special ability (emotion glow description)
- Character art
- "Meet [Name]" expandable section

### 5. About (`/about`)
- Brand story: why Lumie & Friends exists
- Mission statement: emotional wellness + neurodivergent kids
- The Glowwood world description

### 6. Contact (`/contact`)
- Simple contact form (name, email, message) → sends via Resend

---

## Initial Product Catalog (seed data)

```js
const products = [
  {
    slug: "lumies-feelings-activity-bundle",
    name: "Lumie's Feelings Activity Bundle",
    price: 900, // cents
    description: "12 printable activity pages to help kids name, understand, and express their feelings. Features Lumie the Glowling.",
    includes: ["12 activity pages (PDF)", "Emotion wheel", "Feelings journal prompts", "Coloring pages"],
    category: "activity-bundles",
  },
  {
    slug: "nixie-ocean-of-calm-bundle",
    name: "Nixie's Ocean of Calm Bundle",
    price: 900,
    description: "Gentle calming activities inspired by Nixie the Tidesprite. Perfect for anxious or overwhelmed kids.",
    includes: ["8 calming activity pages (PDF)", "Breathing exercise cards", "Nixie coloring sheets"],
    category: "activity-bundles",
  },
  {
    slug: "bramble-brave-and-cozy-bundle",
    name: "Bramble's Brave & Cozy Bundle",
    price: 900,
    description: "Grounding and courage-building activities with Bramble the Thornling. For kids who need extra comfort.",
    includes: ["8 activity pages (PDF)", "Gratitude prompts", "Bramble coloring sheets"],
    category: "activity-bundles",
  },
  {
    slug: "glowwood-character-sticker-sheet",
    name: "Glowwood Character Sticker Sheet",
    price: 400,
    description: "Printable sticker sheet featuring all three Glowwood friends. Print at home on sticker paper.",
    includes: ["1 printable PDF sticker sheet", "24 character stickers"],
    category: "sticker-sheets",
  },
  {
    slug: "glowwood-complete-bundle",
    name: "The Complete Glowwood Bundle",
    price: 2400,
    description: "Everything in one. All three character activity bundles + sticker sheet. Best value.",
    includes: ["All 3 activity bundles", "Sticker sheet", "Bonus Glowwood world map coloring page"],
    category: "activity-bundles",
    badge: "Best Value",
  },
]
```

---

## Stripe Integration
- Use `stripe` npm package
- Create Checkout Session on `/api/checkout` route
- Redirect to `/success` on payment complete, `/shop` on cancel
- Products defined in `lib/products.ts` — no database needed for MVP
- Stripe secret key from env: `STRIPE_SECRET_KEY`
- Stripe publishable key from env: `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`

---

## Social Links (placeholders — to be updated)
- Instagram: https://instagram.com/heylumie
- Facebook: https://facebook.com/heylumie
- TikTok: https://tiktok.com/@heylumie
- YouTube: https://youtube.com/@heylumie
- Pinterest: https://pinterest.com/heylumie

---

## Environment Variables Needed
```
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
RESEND_API_KEY=
NEXT_PUBLIC_SITE_URL=https://heylumie.org
```

---

## Design Tokens
```
Primary bg: #0d1117 (deep forest night)
Accent gold: #f5c842
Accent teal: #4ecdc4
Accent purple: #b48ee8
Accent opal: #d4b8e0
Glow overlay: radial-gradient(ellipse, rgba(78,205,196,0.15), transparent)
Font heading: Nunito (700, 800)
Font body: Inter (400, 500)
Border radius: rounded-2xl throughout
```

---

## Deliverables
1. Full Next.js app scaffolded and working locally
2. All 5 pages built with real content
3. Stripe Checkout working (test mode)
4. Email signup form working (logs to console if no Resend key)
5. Social links in footer + home strip
6. `vercel.json` configured for deployment
7. `.env.example` with all required vars
8. `README.md` with setup + deploy instructions

---

## Completion Signal
When completely finished, run:
openclaw system event --text "heylumie.org site is built — ready for review at ~/Projects/heylumie" --mode now
