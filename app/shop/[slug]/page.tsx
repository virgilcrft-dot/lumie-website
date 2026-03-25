import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { products, getProductBySlug, formatPrice } from "@/lib/products";
import { CheckCircle, ArrowLeft, Download, ShieldCheck, Printer, Heart } from "lucide-react";
import ProductCard from "@/components/ProductCard";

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

const trustSignals = [
  { icon: Download, label: "Instant PDF Download" },
  { icon: Printer, label: "Print at Home" },
  { icon: ShieldCheck, label: "Ages 2–8" },
  { icon: Heart, label: "Neurodivergent-Friendly" },
];

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: `${product.description} Instant PDF download. Ages 2–8. Neurodivergent-friendly.`,
    openGraph: {
      title: `${product.name} | Lumie & Friends`,
      description: product.description,
    },
  };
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

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);
  const gumroadUrl = `https://heylumie.gumroad.com/l/${product.slug}`;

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

            {/* Instant download badge */}
            <span
              className="absolute bottom-4 left-4 text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-1.5"
              style={{
                backgroundColor: "rgba(0,0,0,0.6)",
                color: style.accent,
                border: `1px solid ${style.accent}40`,
                fontFamily: "var(--font-inter)",
                backdropFilter: "blur(8px)",
              }}
            >
              <Download size={12} />
              Instant Download
            </span>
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

            {/* Trust signals */}
            <div className="flex flex-wrap gap-2 mb-6">
              {trustSignals.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full"
                  style={{
                    backgroundColor: `${style.accent}10`,
                    color: style.accent,
                    border: `1px solid ${style.accent}30`,
                    fontFamily: "var(--font-inter)",
                  }}
                >
                  <Icon size={12} />
                  {label}
                </span>
              ))}
            </div>

            {/* Price */}
            <div
              className="text-4xl font-bold mb-8"
              style={{
                fontFamily: "var(--font-nunito)",
                fontWeight: 800,
                color: style.accent,
              }}
            >
              {formatPrice(product.price)}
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

            {/* Buy button — Gumroad */}
            <a
              href={gumroadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl text-base font-medium transition-all duration-200"
              style={{
                backgroundColor: style.accent,
                color: "#0d1117",
                fontFamily: "var(--font-nunito)",
                fontWeight: 800,
                boxShadow: `0 0 30px ${style.accent}40`,
                textDecoration: "none",
              }}
            >
              <Download size={20} />
              Buy Now — {formatPrice(product.price)}
            </a>

            <p
              className="text-xs text-center mt-3"
              style={{ color: "rgba(240,240,240,0.3)", fontFamily: "var(--font-inter)" }}
            >
              Secure checkout via Gumroad · Instant PDF delivery
            </p>
          </div>
        </div>

        {/* You might also like */}
        {related.length > 0 && (
          <section className="mt-24">
            <div className="text-center mb-10">
              <h2
                className="text-3xl"
                style={{
                  fontFamily: "var(--font-nunito)",
                  fontWeight: 800,
                  color: "#f0f0f0",
                }}
              >
                You might also like
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
