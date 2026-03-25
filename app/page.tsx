import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { characters } from "@/lib/characters";
import { products } from "@/lib/products";
import CharacterCard from "@/components/CharacterCard";
import ProductCard from "@/components/ProductCard";
import EmailSignup from "@/components/EmailSignup";

export const metadata: Metadata = {
  title: "Lumie & Friends — Where Feelings Glow",
  description:
    "Magical printable activities to help little ones name, understand, and embrace every emotion — with Lumie, Nixie, and Bramble from the enchanted Glowwood forest.",
  alternates: {
    canonical: "/",
  },
};

const socialLinks = [
  {
    href: "https://instagram.com/heylumie",
    label: "Instagram",
    svg: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
      </svg>
    ),
  },
  {
    href: "https://facebook.com/heylumie",
    label: "Facebook",
    svg: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
      </svg>
    ),
  },
  {
    href: "https://tiktok.com/@heylumie",
    label: "TikTok",
    svg: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/>
      </svg>
    ),
  },
  {
    href: "https://youtube.com/@heylumie",
    label: "YouTube",
    svg: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
        <polygon fill="#0d1117" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
      </svg>
    ),
  },
  {
    href: "https://pinterest.com/heylumie",
    label: "Pinterest",
    svg: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
      </svg>
    ),
  },
];

const sparklePositions = [
  { top: "12%", left: "8%", delay: "0s", size: "1.5rem" },
  { top: "20%", left: "85%", delay: "0.8s", size: "1rem" },
  { top: "65%", left: "6%", delay: "1.4s", size: "1.2rem" },
  { top: "75%", left: "90%", delay: "0.4s", size: "0.9rem" },
  { top: "40%", left: "92%", delay: "1.8s", size: "1.4rem" },
  { top: "88%", left: "15%", delay: "0.6s", size: "1rem" },
];

export default function HomePage() {
  const featuredProducts = products.slice(0, 3);

  return (
    <div style={{ backgroundColor: "#0d1117" }}>
      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          background: "linear-gradient(-45deg, #0d1117, #1a1f2e, #0f1923, #13182b, #0d1117)",
          backgroundSize: "400% 400%",
          animation: "hero-gradient-shift 12s ease infinite",
        }}
      >
        {/* Glow overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(78,205,196,0.12) 0%, transparent 70%)",
          }}
        />

        {/* Sparkles */}
        {sparklePositions.map((pos, i) => (
          <span
            key={i}
            className="absolute pointer-events-none select-none"
            style={{
              top: pos.top,
              left: pos.left,
              fontSize: pos.size,
              animation: `sparkle 3s ease-in-out ${pos.delay} infinite`,
              color: i % 2 === 0 ? "#f5c842" : "#4ecdc4",
            }}
          >
            ✦
          </span>
        ))}

        {/* Hero content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto py-32">
          {/* Pre-headline */}
          <span
            className="inline-block text-sm font-medium px-4 py-2 rounded-full mb-8 uppercase tracking-widest"
            style={{
              backgroundColor: "rgba(78,205,196,0.12)",
              color: "#4ecdc4",
              border: "1px solid rgba(78,205,196,0.25)",
              fontFamily: "var(--font-inter)",
            }}
          >
            ✨ Welcome to the Glowwood
          </span>

          {/* Main headline */}
          <h1
            className="text-6xl sm:text-7xl md:text-8xl mb-6 leading-none"
            style={{
              fontFamily: "var(--font-nunito)",
              fontWeight: 800,
              background: "linear-gradient(135deg, #f5c842 0%, #ffd700 40%, #f5c842 70%, #4ecdc4 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "shimmer 4s linear infinite",
            }}
          >
            Where feelings glow.
          </h1>

          {/* Subheadline */}
          <p
            className="text-xl sm:text-2xl mb-10 max-w-2xl mx-auto leading-relaxed"
            style={{
              color: "rgba(240,240,240,0.7)",
              fontFamily: "var(--font-inter)",
              fontWeight: 400,
            }}
          >
            Magical printable activities to help little ones name, understand,
            and embrace every emotion — with a little help from the Glowwood friends.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/characters"
              className="px-8 py-4 rounded-2xl text-base font-medium transition-all duration-200"
              style={{
                backgroundColor: "#f5c842",
                color: "#0d1117",
                fontFamily: "var(--font-nunito)",
                fontWeight: 800,
                boxShadow: "0 0 30px rgba(245,200,66,0.35)",
              }}
            >
              Meet the Glowwood 🌟
            </Link>
            <Link
              href="/shop"
              className="px-8 py-4 rounded-2xl text-base font-medium transition-all duration-200"
              style={{
                backgroundColor: "transparent",
                color: "#4ecdc4",
                border: "2px solid rgba(78,205,196,0.5)",
                fontFamily: "var(--font-nunito)",
                fontWeight: 700,
              }}
            >
              Visit the Shop ✦
            </Link>
          </div>

          {/* Floating character art */}
          <div
            className="mt-16 flex items-end justify-center gap-6"
            style={{ animation: "float 5s ease-in-out infinite" }}
          >
            <div
              className="rounded-full overflow-hidden"
              style={{
                width: 80,
                height: 80,
                border: "2px solid rgba(212,184,224,0.4)",
                boxShadow: "0 0 20px rgba(212,184,224,0.3)",
                opacity: 0.85,
              }}
            >
              <Image src="/images/nixie.png" alt="Nixie" width={80} height={80} className="object-cover w-full h-full" style={{ objectPosition: "top center" }} />
            </div>
            <div
              className="rounded-full overflow-hidden"
              style={{
                width: 110,
                height: 110,
                border: "2px solid rgba(245,200,66,0.5)",
                boxShadow: "0 0 30px rgba(245,200,66,0.4)",
              }}
            >
              <Image src="/images/lumie-hero.jpg" alt="Lumie" width={110} height={110} className="object-cover w-full h-full" style={{ objectPosition: "top center" }} />
            </div>
            <div
              className="rounded-full overflow-hidden"
              style={{
                width: 80,
                height: 80,
                border: "2px solid rgba(78,205,196,0.4)",
                boxShadow: "0 0 20px rgba(78,205,196,0.3)",
                opacity: 0.85,
              }}
            >
              <Image src="/images/bramble.png" alt="Bramble" width={80} height={80} className="object-cover w-full h-full" style={{ objectPosition: "top center" }} />
            </div>
          </div>
        </div>
      </section>

      {/* Characters Section */}
      <section className="py-24 px-6 relative" style={{ backgroundColor: "#0d1117" }}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at 30% 50%, rgba(180,142,232,0.06), transparent 60%)",
          }}
        />
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-16">
            <span
              className="text-sm uppercase tracking-widest"
              style={{ color: "#b48ee8", fontFamily: "var(--font-inter)" }}
            >
              The Glowwood Gang
            </span>
            <h2
              className="text-4xl sm:text-5xl mt-3"
              style={{
                fontFamily: "var(--font-nunito)",
                fontWeight: 800,
                color: "#f0f0f0",
              }}
            >
              Meet your feeling friends
            </h2>
            <p
              className="mt-4 text-lg max-w-xl mx-auto"
              style={{ color: "rgba(240,240,240,0.55)", fontFamily: "var(--font-inter)" }}
            >
              Three magical creatures from the Glowwood, each with their own special gift for helping kids understand their hearts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {characters.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>
        </div>
      </section>

      {/* Email Signup Strip */}
      <section
        className="py-20 px-6 relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0f1923 0%, #1a2535 50%, #0f1923 100%)",
          borderTop: "1px solid rgba(78,205,196,0.1)",
          borderBottom: "1px solid rgba(78,205,196,0.1)",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at center, rgba(78,205,196,0.08), transparent 70%)",
          }}
        />
        <div className="max-w-2xl mx-auto text-center relative">
          <div className="text-5xl mb-4">🌟</div>
          <h2
            className="text-3xl sm:text-4xl mb-3"
            style={{
              fontFamily: "var(--font-nunito)",
              fontWeight: 800,
              color: "#f0f0f0",
            }}
          >
            Join the Glowwood
          </h2>
          <p
            className="mb-8 text-lg"
            style={{ color: "rgba(240,240,240,0.6)", fontFamily: "var(--font-inter)" }}
          >
            Get free activities, new character stories, and special offers — straight to your inbox.
          </p>
          <EmailSignup />
          <p
            className="mt-4 text-xs"
            style={{ color: "rgba(240,240,240,0.3)", fontFamily: "var(--font-inter)" }}
          >
            No spam. Just sparkles. Unsubscribe anytime.
          </p>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-6" style={{ backgroundColor: "#0d1117" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span
              className="text-sm uppercase tracking-widest"
              style={{ color: "#f5c842", fontFamily: "var(--font-inter)" }}
            >
              Printable Downloads
            </span>
            <h2
              className="text-4xl sm:text-5xl mt-3"
              style={{
                fontFamily: "var(--font-nunito)",
                fontWeight: 800,
                color: "#f0f0f0",
              }}
            >
              Feelings come alive
            </h2>
            <p
              className="mt-4 text-lg max-w-xl mx-auto"
              style={{ color: "rgba(240,240,240,0.55)", fontFamily: "var(--font-inter)" }}
            >
              Beautifully designed printable bundles to download instantly and use at home or in the classroom.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/shop"
              className="px-8 py-4 rounded-2xl text-base font-medium inline-block transition-all duration-200"
              style={{
                backgroundColor: "rgba(78,205,196,0.12)",
                color: "#4ecdc4",
                border: "1px solid rgba(78,205,196,0.3)",
                fontFamily: "var(--font-nunito)",
                fontWeight: 700,
              }}
            >
              See All Products →
            </Link>
          </div>
        </div>
      </section>

      {/* Social Proof Strip */}
      <section
        className="py-12 px-6"
        style={{
          backgroundColor: "#080c10",
          borderTop: "1px solid rgba(255,255,255,0.05)",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 text-center">
            <div>
              <p
                className="text-2xl font-bold"
                style={{ fontFamily: "var(--font-nunito)", fontWeight: 800, color: "#f5c842" }}
              >
                500+
              </p>
              <p className="text-xs uppercase tracking-widest mt-1" style={{ color: "rgba(240,240,240,0.4)", fontFamily: "var(--font-inter)" }}>
                Families Joined
              </p>
            </div>
            <div className="hidden sm:block w-px h-10" style={{ backgroundColor: "rgba(255,255,255,0.08)" }} />
            <div>
              <p
                className="text-2xl font-bold"
                style={{ fontFamily: "var(--font-nunito)", fontWeight: 800, color: "#4ecdc4" }}
              >
                Ages 2–8
              </p>
              <p className="text-xs uppercase tracking-widest mt-1" style={{ color: "rgba(240,240,240,0.4)", fontFamily: "var(--font-inter)" }}>
                Perfect Range
              </p>
            </div>
            <div className="hidden sm:block w-px h-10" style={{ backgroundColor: "rgba(255,255,255,0.08)" }} />
            <div>
              <p
                className="text-2xl font-bold"
                style={{ fontFamily: "var(--font-nunito)", fontWeight: 800, color: "#b48ee8" }}
              >
                Instant
              </p>
              <p className="text-xs uppercase tracking-widest mt-1" style={{ color: "rgba(240,240,240,0.4)", fontFamily: "var(--font-inter)" }}>
                PDF Download
              </p>
            </div>
            <div className="hidden sm:block w-px h-10" style={{ backgroundColor: "rgba(255,255,255,0.08)" }} />
            <div>
              <p
                className="text-sm font-medium italic"
                style={{ fontFamily: "var(--font-nunito)", fontWeight: 700, color: "rgba(240,240,240,0.6)" }}
              >
                Helping neurodivergent kids name their feelings since 2026 ✨
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* From the Glowwood Blog */}
      <section className="py-24 px-6" style={{ backgroundColor: "#0d1117" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span
              className="text-sm uppercase tracking-widest"
              style={{ color: "#4ecdc4", fontFamily: "var(--font-inter)" }}
            >
              Free Resources
            </span>
            <h2
              className="text-4xl sm:text-5xl mt-3"
              style={{ fontFamily: "var(--font-nunito)", fontWeight: 800, color: "#f0f0f0" }}
            >
              From the Glowwood Blog
            </h2>
            <p
              className="mt-4 text-lg max-w-xl mx-auto"
              style={{ color: "rgba(240,240,240,0.55)", fontFamily: "var(--font-inter)" }}
            >
              Free printables, parenting guides, and emotional wellness resources — no purchase needed.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                accent: "#f5c842",
                emoji: "🌟",
                type: "Free Printable",
                title: "Lumie's Daily Feelings Check-In",
                description: "A quick morning check-in sheet to help little ones name their feelings before the day begins.",
                href: "/resources",
              },
              {
                accent: "#4ecdc4",
                emoji: "💬",
                type: "Parent Guide",
                title: "5 Ways to Talk About Big Feelings",
                description: "Gentle conversation starters for parents of children ages 2–8, especially helpful for neurodivergent kids.",
                href: "/resources",
              },
              {
                accent: "#b48ee8",
                emoji: "🌿",
                type: "Activity Guide",
                title: "Glowwood Guide to Calm-Down Corners",
                description: "Everything you need to set up a calm-down corner at home or in the classroom with Glowwood magic.",
                href: "/resources",
              },
            ].map((post) => (
              <Link
                key={post.title}
                href={post.href}
                className="rounded-2xl p-6 block transition-transform duration-300 hover:-translate-y-1"
                style={{
                  backgroundColor: "rgba(255,255,255,0.03)",
                  border: `1px solid ${post.accent}25`,
                  textDecoration: "none",
                }}
              >
                <div className="text-3xl mb-4">{post.emoji}</div>
                <span
                  className="text-xs uppercase tracking-widest"
                  style={{ color: post.accent, fontFamily: "var(--font-inter)" }}
                >
                  {post.type}
                </span>
                <h3
                  className="text-lg mt-2 mb-3"
                  style={{ fontFamily: "var(--font-nunito)", fontWeight: 800, color: "#f0f0f0" }}
                >
                  {post.title}
                </h3>
                <p
                  className="text-sm leading-relaxed mb-4"
                  style={{ color: "rgba(240,240,240,0.55)", fontFamily: "var(--font-inter)" }}
                >
                  {post.description}
                </p>
                <span
                  className="text-sm font-medium"
                  style={{ color: post.accent, fontFamily: "var(--font-nunito)", fontWeight: 700 }}
                >
                  Read More →
                </span>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/resources"
              className="px-8 py-4 rounded-2xl text-base font-medium inline-block transition-all duration-200"
              style={{
                backgroundColor: "rgba(78,205,196,0.12)",
                color: "#4ecdc4",
                border: "1px solid rgba(78,205,196,0.3)",
                fontFamily: "var(--font-nunito)",
                fontWeight: 700,
              }}
            >
              See All Free Resources →
            </Link>
          </div>
        </div>
      </section>

      {/* Social Links */}
      <section
        className="py-16 px-6"
        style={{
          backgroundColor: "#080c10",
          borderTop: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <div className="max-w-2xl mx-auto text-center">
          <p
            className="text-sm uppercase tracking-widest mb-8"
            style={{ color: "rgba(240,240,240,0.4)", fontFamily: "var(--font-inter)" }}
          >
            Follow along
          </p>
          <div className="flex items-center justify-center gap-5">
            {socialLinks.map(({ href, label, svg }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex flex-col items-center gap-2 group"
                style={{ color: "rgba(240,240,240,0.45)" }}
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-200 group-hover:scale-110"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  {svg}
                </div>
                <span className="text-xs" style={{ fontFamily: "var(--font-inter)" }}>
                  {label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
