"use client";

import { useState } from "react";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

const categories = [
  { id: "all", label: "All" },
  { id: "activity-bundles", label: "Activity Bundles" },
  { id: "sticker-sheets", label: "Sticker Sheets" },
];

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <div style={{ backgroundColor: "#0d1117", minHeight: "100vh" }}>
      {/* Page Header */}
      <section
        className="py-20 px-6 text-center relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0d1117 0%, #1a1f2e 60%, #0d1117 100%)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(245,200,66,0.08), transparent 70%)",
          }}
        />
        <div className="relative max-w-3xl mx-auto">
          <span
            className="text-sm uppercase tracking-widest"
            style={{ color: "#f5c842", fontFamily: "var(--font-inter)" }}
          >
            Printable Downloads
          </span>
          <h1
            className="text-5xl sm:text-6xl mt-3 mb-4"
            style={{
              fontFamily: "var(--font-nunito)",
              fontWeight: 800,
              color: "#f0f0f0",
            }}
          >
            The Glowwood Shop
          </h1>
          <p
            className="text-lg"
            style={{
              color: "rgba(240,240,240,0.6)",
              fontFamily: "var(--font-inter)",
            }}
          >
            Instant-download printable activities designed to help kids navigate emotions with magic and heart.
          </p>
        </div>
      </section>

      {/* Filter tabs */}
      <section className="px-6 pt-10 pb-4 max-w-6xl mx-auto">
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className="px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200"
              style={
                activeCategory === cat.id
                  ? {
                      backgroundColor: "#f5c842",
                      color: "#0d1117",
                      fontFamily: "var(--font-nunito)",
                      fontWeight: 700,
                    }
                  : {
                      backgroundColor: "rgba(255,255,255,0.05)",
                      color: "rgba(240,240,240,0.65)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      fontFamily: "var(--font-nunito)",
                      fontWeight: 700,
                    }
              }
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Product Grid */}
      <section className="px-6 py-8 pb-24 max-w-6xl mx-auto">
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">🔍</div>
            <p style={{ color: "rgba(240,240,240,0.5)", fontFamily: "var(--font-inter)" }}>
              No products in this category yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
