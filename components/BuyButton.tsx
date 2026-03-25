"use client";

import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { formatPrice } from "@/lib/products";

interface BuyButtonProps {
  slug: string;
  price: number;
}

export default function BuyButton({ slug, price }: BuyButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleBuy = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error || "Something went wrong. Please try again.");
        setLoading(false);
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div>
      {error && (
        <p
          className="text-sm mb-4"
          style={{ color: "#f87171", fontFamily: "var(--font-inter)" }}
        >
          {error}
        </p>
      )}
      <button
        onClick={handleBuy}
        disabled={loading}
        className="w-full py-4 rounded-2xl text-lg font-medium flex items-center justify-center gap-3 transition-all duration-200"
        style={{
          backgroundColor: loading ? "rgba(245,200,66,0.6)" : "#f5c842",
          color: "#0d1117",
          fontFamily: "var(--font-nunito)",
          fontWeight: 800,
          boxShadow: loading ? "none" : "0 0 30px rgba(245,200,66,0.3)",
          cursor: loading ? "not-allowed" : "pointer",
          border: "none",
        }}
      >
        <ShoppingBag size={20} />
        {loading ? "Redirecting…" : `Buy Now — ${formatPrice(price)}`}
      </button>
      <p
        className="text-xs text-center mt-4"
        style={{
          color: "rgba(240,240,240,0.35)",
          fontFamily: "var(--font-inter)",
        }}
      >
        Instant digital download. Secure checkout via Stripe. ✨
      </p>
    </div>
  );
}
