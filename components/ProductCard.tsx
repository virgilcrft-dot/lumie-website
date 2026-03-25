import Link from "next/link";
import { type Product, formatPrice } from "@/lib/products";

const categoryColors: Record<string, { bg: string; accent: string; emoji: string }> = {
  "activity-bundles": {
    bg: "linear-gradient(135deg, #1a0f2e 0%, #2d1b69 50%, #1a0f2e 100%)",
    accent: "#b48ee8",
    emoji: "📖✨",
  },
  "sticker-sheets": {
    bg: "linear-gradient(135deg, #0f2318 0%, #1a4a2e 50%, #0f2318 100%)",
    accent: "#4ecdc4",
    emoji: "⭐🎨",
  },
  "coloring-pages": {
    bg: "linear-gradient(135deg, #1a0f0f 0%, #4a1f1f 50%, #1a0f0f 100%)",
    accent: "#f5c842",
    emoji: "🎨🌈",
  },
};

const slugToStyle: Record<string, { bg: string; accent: string; emoji: string }> = {
  "lumies-feelings-activity-bundle": {
    bg: "linear-gradient(135deg, #1a1500 0%, #3d2f00 50%, #1a1500 100%)",
    accent: "#f5c842",
    emoji: "🐉✨",
  },
  "nixie-ocean-of-calm-bundle": {
    bg: "linear-gradient(135deg, #0a1a1f 0%, #0f2d38 50%, #0a1a1f 100%)",
    accent: "#d4b8e0",
    emoji: "🧚‍♀️💧",
  },
  "bramble-brave-and-cozy-bundle": {
    bg: "linear-gradient(135deg, #0a1a0a 0%, #1a3a1a 50%, #0a1a0a 100%)",
    accent: "#4ecdc4",
    emoji: "🦔🌿",
  },
  "glowwood-character-sticker-sheet": {
    bg: "linear-gradient(135deg, #0f0f1a 0%, #1e1e3f 50%, #0f0f1a 100%)",
    accent: "#b48ee8",
    emoji: "⭐🎨",
  },
  "glowwood-complete-bundle": {
    bg: "linear-gradient(135deg, #1a0f00 0%, #3d2000 30%, #0f1a1a 70%, #1a0f00 100%)",
    accent: "#f5c842",
    emoji: "🌟🎁",
  },
};

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const style =
    slugToStyle[product.slug] ||
    categoryColors[product.category] ||
    categoryColors["activity-bundles"];

  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group block rounded-2xl overflow-hidden transition-transform duration-300 hover:-translate-y-1"
      style={{
        backgroundColor: "rgba(255,255,255,0.03)",
        border: `1px solid ${style.accent}33`,
        boxShadow: `0 0 20px ${style.accent}18`,
      }}
    >
      {/* Gradient image area */}
      <div
        className="relative h-52 flex items-center justify-center"
        style={{ background: style.bg }}
      >
        {/* Glow overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at center, ${style.accent}18, transparent 70%)`,
          }}
        />
        <span
          className="text-6xl relative z-10 float-animation"
          style={{ filter: `drop-shadow(0 0 20px ${style.accent}80)` }}
        >
          {style.emoji}
        </span>

        {product.badge && (
          <span
            className="absolute top-3 right-3 text-xs font-medium px-3 py-1 rounded-full"
            style={{
              backgroundColor: "#f5c842",
              color: "#0d1117",
              fontFamily: "var(--font-nunito)",
              fontWeight: 700,
            }}
          >
            {product.badge}
          </span>
        )}
      </div>

      {/* Info area */}
      <div className="p-5">
        <span
          className="text-xs font-medium uppercase tracking-widest"
          style={{
            color: style.accent,
            fontFamily: "var(--font-inter)",
          }}
        >
          {product.category.replace(/-/g, " ")}
        </span>

        <h3
          className="text-lg mt-2 mb-2 leading-snug"
          style={{
            fontFamily: "var(--font-nunito)",
            fontWeight: 800,
            color: "#f0f0f0",
          }}
        >
          {product.name}
        </h3>

        <p
          className="text-sm leading-relaxed mb-4"
          style={{
            color: "rgba(240,240,240,0.55)",
            fontFamily: "var(--font-inter)",
          }}
        >
          {product.description.length > 80
            ? product.description.slice(0, 80) + "…"
            : product.description}
        </p>

        <div className="flex items-center justify-between">
          <span
            className="text-2xl font-bold"
            style={{
              fontFamily: "var(--font-nunito)",
              fontWeight: 800,
              color: style.accent,
            }}
          >
            {formatPrice(product.price)}
          </span>
          <span
            className="px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
            style={{
              backgroundColor: `${style.accent}20`,
              color: style.accent,
              border: `1px solid ${style.accent}40`,
              fontFamily: "var(--font-nunito)",
              fontWeight: 700,
            }}
          >
            View
          </span>
        </div>
      </div>
    </Link>
  );
}
