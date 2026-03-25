import { notFound } from "next/navigation";
import Link from "next/link";
import { products, getProductBySlug } from "@/lib/products";
import { CheckCircle, ArrowLeft } from "lucide-react";
import BuyButton from "@/components/BuyButton";

const slugToStyle: Record<
  string,
  { bg: string; accent: string; emoji: string }
> = {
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

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const style = slugToStyle[product.slug] || {
    bg: "linear-gradient(135deg, #1a1f2e 0%, #0d1117 100%)",
    accent: "#f5c842",
    emoji: "✨",
  };

  return (
    <div style={{ backgroundColor: "#0d1117", minHeight: "100vh" }}>
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Back link */}
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-sm mb-10 transition-colors duration-200"
          style={{
            color: "rgba(240,240,240,0.5)",
            fontFamily: "var(--font-inter)",
          }}
        >
          <ArrowLeft size={16} />
          Back to Shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: gradient image */}
          <div
            className="rounded-2xl h-96 lg:h-[480px] flex items-center justify-center relative overflow-hidden"
            style={{ background: style.bg }}
          >
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(ellipse at center, ${style.accent}20, transparent 70%)`,
              }}
            />
            <span
              className="text-8xl relative z-10"
              style={{
                animation: "float 4s ease-in-out infinite",
                filter: `drop-shadow(0 0 30px ${style.accent}80)`,
              }}
            >
              {style.emoji}
            </span>

            {product.badge && (
              <span
                className="absolute top-4 right-4 text-sm font-medium px-4 py-2 rounded-full"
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

          {/* Right: product info */}
          <div>
            <span
              className="text-xs uppercase tracking-widest"
              style={{ color: style.accent, fontFamily: "var(--font-inter)" }}
            >
              {product.category.replace(/-/g, " ")}
            </span>

            <h1
              className="text-4xl sm:text-5xl mt-3 mb-4 leading-tight"
              style={{
                fontFamily: "var(--font-nunito)",
                fontWeight: 800,
                color: "#f0f0f0",
              }}
            >
              {product.name}
            </h1>

            <p
              className="text-lg mb-6 leading-relaxed"
              style={{
                color: "rgba(240,240,240,0.65)",
                fontFamily: "var(--font-inter)",
              }}
            >
              {product.description}
            </p>

            {/* Price */}
            <div
              className="text-4xl font-bold mb-8"
              style={{
                fontFamily: "var(--font-nunito)",
                fontWeight: 800,
                color: style.accent,
              }}
            >
              ${(product.price / 100).toFixed(2)}
            </div>

            {/* What's included */}
            <div
              className="rounded-2xl p-6 mb-8"
              style={{
                backgroundColor: "rgba(255,255,255,0.03)",
                border: `1px solid ${style.accent}25`,
              }}
            >
              <h3
                className="text-sm uppercase tracking-widest mb-4"
                style={{ color: style.accent, fontFamily: "var(--font-inter)" }}
              >
                What&apos;s Included
              </h3>
              <ul className="space-y-3">
                {product.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm"
                    style={{
                      color: "rgba(240,240,240,0.75)",
                      fontFamily: "var(--font-inter)",
                    }}
                  >
                    <CheckCircle
                      size={18}
                      style={{
                        color: style.accent,
                        flexShrink: 0,
                        marginTop: 1,
                      }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Buy button (client component) */}
            <BuyButton slug={product.slug} price={product.price} />
          </div>
        </div>
      </div>
    </div>
  );
}
