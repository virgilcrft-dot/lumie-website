import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import EmailSignup from "@/components/EmailSignup";

export const metadata: Metadata = {
  title: "Free Resources from the Glowwood",
  description:
    "Free printables, activity guides, and parenting tips to help kids name and understand their emotions — from the Lumie & Friends Glowwood crew.",
  openGraph: {
    title: "Free Resources from the Glowwood | Lumie & Friends",
    description:
      "Free printables, activity guides, and parenting tips to help kids name and understand their emotions.",
  },
};

const resources = [
  {
    id: 1,
    title: "Lumie's Daily Feelings Check-In (Free Printable)",
    description:
      "A simple morning check-in sheet to help little ones identify and name their feelings before the day begins. Print and use daily — it only takes 2 minutes.",
    type: "Free Printable",
    cta: "Get Free Download",
    ctaHref: "#email-signup",
    accentColor: "#f5c842",
    image: "/images/lumie.png",
    badge: "Free",
  },
  {
    id: 2,
    title: "5 Ways to Talk to Your Child About Big Feelings",
    description:
      "Practical, research-backed conversation starters for parents of children ages 2–8. These gentle scripts are especially helpful for neurodivergent kids who need extra support with emotional vocabulary.",
    type: "Parent Guide",
    cta: "Read More",
    ctaHref: "#",
    accentColor: "#4ecdc4",
    image: "/images/nixie.png",
    badge: "Article",
  },
  {
    id: 3,
    title: "The Glowwood Guide to Calm-Down Corners",
    description:
      "Everything you need to set up a calm-down corner at home or in the classroom. Includes what to include, how to introduce it to your child, and Glowwood-themed printable labels.",
    type: "Activity Guide",
    cta: "Read More",
    ctaHref: "#",
    accentColor: "#b48ee8",
    image: "/images/bramble.png",
    badge: "Guide",
  },
];

export default function ResourcesPage() {
  return (
    <div style={{ backgroundColor: "#0d1117", minHeight: "100vh" }}>
      {/* Hero */}
      <section
        className="py-20 px-6 text-center relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0d1117 0%, #1a1f2e 60%, #0d1117 100%)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(78,205,196,0.08), transparent 70%)",
          }}
        />
        <div className="relative max-w-3xl mx-auto">
          <span
            className="text-sm uppercase tracking-widest"
            style={{ color: "#4ecdc4", fontFamily: "var(--font-inter)" }}
          >
            Free Resources
          </span>
          <h1
            className="text-5xl sm:text-6xl mt-3 mb-4"
            style={{
              fontFamily: "var(--font-nunito)",
              fontWeight: 800,
              color: "#f0f0f0",
            }}
          >
            From the Glowwood
          </h1>
          <p
            className="text-lg max-w-xl mx-auto"
            style={{
              color: "rgba(240,240,240,0.6)",
              fontFamily: "var(--font-inter)",
            }}
          >
            Free printables, activity guides, and parenting tips to help your
            little one name, understand, and celebrate every feeling.
          </p>
        </div>
      </section>

      {/* Featured freebie */}
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <div
          className="rounded-3xl overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, #1a1500 0%, #2d2400 50%, #1a1500 100%)",
            border: "1px solid rgba(245,200,66,0.2)",
            boxShadow: "0 0 40px rgba(245,200,66,0.08)",
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {/* Content */}
            <div className="p-10 flex flex-col justify-center">
              <span
                className="inline-block text-xs font-medium px-3 py-1 rounded-full mb-4 uppercase tracking-widest w-fit"
                style={{
                  backgroundColor: "rgba(245,200,66,0.15)",
                  color: "#f5c842",
                  border: "1px solid rgba(245,200,66,0.3)",
                  fontFamily: "var(--font-inter)",
                }}
              >
                ✨ Featured Freebie
              </span>
              <h2
                className="text-3xl sm:text-4xl mb-4 leading-tight"
                style={{
                  fontFamily: "var(--font-nunito)",
                  fontWeight: 800,
                  color: "#f0f0f0",
                }}
              >
                Free Lumie Emotion Wheel Poster
              </h2>
              <p
                className="text-base mb-8 leading-relaxed"
                style={{
                  color: "rgba(240,240,240,0.65)",
                  fontFamily: "var(--font-inter)",
                }}
              >
                A beautiful, print-at-home emotion wheel featuring all 7 Lumie
                emotions with colors and expressions. Perfect for bedrooms,
                classrooms, and therapy rooms.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="#email-signup"
                  className="px-6 py-3 rounded-xl text-sm font-medium text-center transition-all duration-200"
                  style={{
                    backgroundColor: "#f5c842",
                    color: "#0d1117",
                    fontFamily: "var(--font-nunito)",
                    fontWeight: 700,
                    boxShadow: "0 0 20px rgba(245,200,66,0.3)",
                  }}
                >
                  Join email list to download →
                </Link>
                <Link
                  href="/shop"
                  className="px-6 py-3 rounded-xl text-sm font-medium text-center transition-all duration-200"
                  style={{
                    backgroundColor: "transparent",
                    color: "#f5c842",
                    border: "1px solid rgba(245,200,66,0.3)",
                    fontFamily: "var(--font-nunito)",
                    fontWeight: 700,
                  }}
                >
                  See all products
                </Link>
              </div>
            </div>
            {/* Image */}
            <div
              className="relative h-64 md:h-auto flex items-center justify-center"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(245,200,66,0.12), transparent 70%)",
              }}
            >
              <Image
                src="/images/lumie.png"
                alt="Lumie Emotion Wheel"
                width={240}
                height={240}
                className="object-contain"
                style={{ filter: "drop-shadow(0 0 30px rgba(245,200,66,0.4))" }}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Resource cards */}
      <section className="px-6 pb-16 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span
            className="text-sm uppercase tracking-widest"
            style={{ color: "#b48ee8", fontFamily: "var(--font-inter)" }}
          >
            Free Guides &amp; Printables
          </span>
          <h2
            className="text-4xl mt-3"
            style={{
              fontFamily: "var(--font-nunito)",
              fontWeight: 800,
              color: "#f0f0f0",
            }}
          >
            Explore the Library
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {resources.map((resource) => (
            <div
              key={resource.id}
              className="rounded-2xl overflow-hidden flex flex-col"
              style={{
                backgroundColor: "rgba(255,255,255,0.03)",
                border: `1px solid ${resource.accentColor}25`,
              }}
            >
              {/* Image area */}
              <div
                className="h-48 flex items-center justify-center relative"
                style={{
                  background: `radial-gradient(ellipse at center, ${resource.accentColor}12, #0d1117 70%)`,
                }}
              >
                <Image
                  src={resource.image}
                  alt={resource.title}
                  width={120}
                  height={120}
                  className="object-contain"
                  style={{
                    filter: `drop-shadow(0 0 20px ${resource.accentColor}60)`,
                  }}
                  loading="lazy"
                />
                <span
                  className="absolute top-3 right-3 text-xs font-medium px-3 py-1 rounded-full"
                  style={{
                    backgroundColor: `${resource.accentColor}20`,
                    color: resource.accentColor,
                    border: `1px solid ${resource.accentColor}40`,
                    fontFamily: "var(--font-nunito)",
                    fontWeight: 700,
                  }}
                >
                  {resource.badge}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <span
                  className="text-xs uppercase tracking-widest mb-2"
                  style={{
                    color: resource.accentColor,
                    fontFamily: "var(--font-inter)",
                  }}
                >
                  {resource.type}
                </span>
                <h3
                  className="text-lg mb-3 leading-snug"
                  style={{
                    fontFamily: "var(--font-nunito)",
                    fontWeight: 800,
                    color: "#f0f0f0",
                  }}
                >
                  {resource.title}
                </h3>
                <p
                  className="text-sm leading-relaxed mb-6 flex-1"
                  style={{
                    color: "rgba(240,240,240,0.55)",
                    fontFamily: "var(--font-inter)",
                  }}
                >
                  {resource.description}
                </p>
                <Link
                  href={resource.ctaHref}
                  className="text-sm font-medium px-5 py-2 rounded-xl text-center transition-all duration-200"
                  style={{
                    backgroundColor: `${resource.accentColor}15`,
                    color: resource.accentColor,
                    border: `1px solid ${resource.accentColor}35`,
                    fontFamily: "var(--font-nunito)",
                    fontWeight: 700,
                  }}
                >
                  {resource.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Email signup */}
      <section
        id="email-signup"
        className="py-20 px-6 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0f1923 0%, #1a2535 50%, #0f1923 100%)",
          borderTop: "1px solid rgba(78,205,196,0.1)",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(78,205,196,0.08), transparent 70%)",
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
            Get the Free Emotion Wheel
          </h2>
          <p
            className="mb-8 text-lg"
            style={{
              color: "rgba(240,240,240,0.6)",
              fontFamily: "var(--font-inter)",
            }}
          >
            Join the Glowwood and get your free Lumie Emotion Wheel poster,
            plus new resources delivered straight to your inbox.
          </p>
          <EmailSignup source="resources-page" />
          <p
            className="mt-4 text-xs"
            style={{
              color: "rgba(240,240,240,0.3)",
              fontFamily: "var(--font-inter)",
            }}
          >
            No spam. Just sparkles. Unsubscribe anytime.
          </p>
        </div>
      </section>
    </div>
  );
}
