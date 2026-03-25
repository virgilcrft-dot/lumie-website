export type Product = {
  slug: string;
  name: string;
  price: number;
  description: string;
  includes: string[];
  category: string;
  badge?: string;
};

export const products: Product[] = [
  {
    slug: "lumies-feelings-activity-bundle",
    name: "Lumie's Feelings Activity Bundle",
    price: 900,
    description:
      "12 printable activity pages to help kids name, understand, and express their feelings. Features Lumie the Glowling.",
    includes: [
      "12 activity pages (PDF)",
      "Emotion wheel",
      "Feelings journal prompts",
      "Coloring pages",
    ],
    category: "activity-bundles",
  },
  {
    slug: "nixie-ocean-of-calm-bundle",
    name: "Nixie's Ocean of Calm Bundle",
    price: 900,
    description:
      "Gentle calming activities inspired by Nixie the Tidesprite. Perfect for anxious or overwhelmed kids.",
    includes: [
      "8 calming activity pages (PDF)",
      "Breathing exercise cards",
      "Nixie coloring sheets",
    ],
    category: "activity-bundles",
  },
  {
    slug: "bramble-brave-and-cozy-bundle",
    name: "Bramble's Brave & Cozy Bundle",
    price: 900,
    description:
      "Grounding and courage-building activities with Bramble the Thornling. For kids who need extra comfort.",
    includes: [
      "8 activity pages (PDF)",
      "Gratitude prompts",
      "Bramble coloring sheets",
    ],
    category: "activity-bundles",
  },
  {
    slug: "glowwood-character-sticker-sheet",
    name: "Glowwood Character Sticker Sheet",
    price: 400,
    description:
      "Printable sticker sheet featuring all three Glowwood friends. Print at home on sticker paper.",
    includes: ["1 printable PDF sticker sheet", "24 character stickers"],
    category: "sticker-sheets",
  },
  {
    slug: "glowwood-complete-bundle",
    name: "The Complete Glowwood Bundle",
    price: 2400,
    description:
      "Everything in one. All three character activity bundles + sticker sheet. Best value.",
    includes: [
      "All 3 activity bundles",
      "Sticker sheet",
      "Bonus Glowwood world map coloring page",
    ],
    category: "activity-bundles",
    badge: "Best Value",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}
