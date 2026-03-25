import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Lumie & Friends was born from a belief that every child deserves the tools to understand their feelings — wrapped in a little bit of magic.",
  openGraph: {
    title: "Our Story | Lumie & Friends",
    description:
      "Meet the creators of the Glowwood and learn about our mission to help children navigate emotions.",
  },
};

const pillars = [
  {
    emoji: "💛",
    title: "Emotional Literacy",
    description:
      "We believe every child deserves the language to describe what they feel — because naming an emotion is the first step to understanding it.",
    color: "#f5c842",
  },
  {
    emoji: "🌊",
    title: "Gentle Guidance",
    description:
      "Our activities meet children where they are. No pressure, no rush — just a warm, magical invitation to explore.",
    color: "#4ecdc4",
  },
  {
    emoji: "✨",
    title: "Creative Play",
    description:
      "Learning happens best through stories and imagination. The Glowwood gives kids a magical context to process real feelings.",
    color: "#b48ee8",
  },
  {
    emoji: "🌿",
    title: "Grounded in Research",
    description:
      "Our activities are inspired by social-emotional learning principles and designed with care for how children actually think and grow.",
    color: "#d4b8e0",
  },
];

export default function AboutPage() {
  return (
    <div style={{ backgroundColor: "#0d1117", minHeight: "100vh" }}>
      {/* Hero */}
      <section
        className="py-24 px-6 relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0d1117 0%, #1a1f2e 60%, #0d1117 100%)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at 70% 50%, rgba(245,200,66,0.08), transparent 60%)",
          }}
        />
        <div className="relative max-w-4xl mx-auto">
          <span
            className="text-sm uppercase tracking-widest"
            style={{ color: "#f5c842", fontFamily: "var(--font-inter)" }}
          >
            Our Story
          </span>
          <h1
            className="text-5xl sm:text-6xl mt-3 mb-6"
            style={{
              fontFamily: "var(--font-nunito)",
              fontWeight: 800,
              color: "#f0f0f0",
            }}
          >
            Built for little hearts
          </h1>
          <p
            className="text-xl max-w-2xl leading-relaxed"
            style={{
              color: "rgba(240,240,240,0.65)",
              fontFamily: "var(--font-inter)",
            }}
          >
            Lumie &amp; Friends was born from a simple belief: that every child should have the tools to understand and express their feelings — wrapped in a little bit of magic.
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Story text */}
          <div>
            <h2
              className="text-3xl mb-6"
              style={{ fontFamily: "var(--font-nunito)", fontWeight: 800, color: "#f0f0f0" }}
            >
              Where it all began
            </h2>
            <div
              className="space-y-4 text-base leading-relaxed"
              style={{ color: "rgba(240,240,240,0.65)", fontFamily: "var(--font-inter)" }}
            >
              <p>
                It started with a question: why is it so hard for kids to say what they&apos;re feeling? Not because they don&apos;t have feelings — they have enormous ones — but because no one had given them the right words, or the right story, to understand them.
              </p>
              <p>
                Lumie, Nixie, and Bramble grew from that question. Three characters with their own personalities, their own special gifts, and their own ways of helping children navigate the big, beautiful, sometimes overwhelming landscape of emotions.
              </p>
              <p>
                Every activity in our bundles is thoughtfully crafted to be engaging, age-appropriate, and genuinely helpful — not just cute. We want kids to actually use these tools and feel better for it.
              </p>
            </div>
          </div>

          {/* Visual element */}
          <div
            className="rounded-2xl p-10 flex items-center justify-center h-72 relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #1a1f2e 0%, #0f1923 100%)",
              border: "1px solid rgba(245,200,66,0.15)",
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                background: "radial-gradient(ellipse at center, rgba(245,200,66,0.12), transparent 70%)",
              }}
            />
            <div className="relative text-center">
              <div
                className="text-7xl mb-3"
                style={{ animation: "float 4s ease-in-out infinite" }}
              >
                🌟
              </div>
              <p
                className="text-lg italic"
                style={{
                  color: "#f5c842",
                  fontFamily: "var(--font-nunito)",
                  fontWeight: 700,
                }}
              >
                &ldquo;Where feelings glow.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section
        className="py-20 px-6"
        style={{
          background: "linear-gradient(135deg, #0f1923 0%, #1a2535 50%, #0f1923 100%)",
          borderTop: "1px solid rgba(78,205,196,0.1)",
          borderBottom: "1px solid rgba(78,205,196,0.1)",
        }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-5xl mb-6">💙</div>
          <h2
            className="text-4xl mb-6"
            style={{ fontFamily: "var(--font-nunito)", fontWeight: 800, color: "#f0f0f0" }}
          >
            Our Mission
          </h2>
          <p
            className="text-xl leading-relaxed"
            style={{ color: "rgba(240,240,240,0.7)", fontFamily: "var(--font-inter)" }}
          >
            To help every child find the words for what they feel — and to make that journey feel like the greatest adventure in a magical forest, guided by the most wonderful friends they&apos;ve ever met.
          </p>
        </div>
      </section>

      {/* Glowwood World */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2
            className="text-4xl"
            style={{ fontFamily: "var(--font-nunito)", fontWeight: 800, color: "#f0f0f0" }}
          >
            The Glowwood World
          </h2>
          <p
            className="mt-4 text-lg max-w-2xl mx-auto"
            style={{ color: "rgba(240,240,240,0.55)", fontFamily: "var(--font-inter)" }}
          >
            The Glowwood is a magical forest where every creature carries a feeling, and the greatest power is understanding your own heart.
          </p>
        </div>

        <div
          className="rounded-2xl p-8 md:p-12"
          style={{
            background: "linear-gradient(135deg, #1a1f2e 0%, #0f1923 100%)",
            border: "1px solid rgba(180,142,232,0.2)",
            boxShadow: "0 0 50px rgba(180,142,232,0.06)",
          }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="text-5xl">🌲</span>
            <div>
              <h3
                className="text-2xl"
                style={{ fontFamily: "var(--font-nunito)", fontWeight: 800, color: "#b48ee8" }}
              >
                A world of feelings
              </h3>
            </div>
          </div>
          <p
            className="text-base leading-relaxed mb-4"
            style={{ color: "rgba(240,240,240,0.65)", fontFamily: "var(--font-inter)" }}
          >
            In the Glowwood, the trees hum with ancient memories, the rivers know your name, and every creature carries a special gift. Lumie lights up the path through difficult emotions. Nixie brings calm to stormy waters. Bramble shows that being brave and being cozy can be the same thing.
          </p>
          <p
            className="text-base leading-relaxed"
            style={{ color: "rgba(240,240,240,0.65)", fontFamily: "var(--font-inter)" }}
          >
            It&apos;s a world we created for children — but parents tend to fall in love with it too.
          </p>
        </div>
      </section>

      {/* Values Pillars */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2
            className="text-4xl"
            style={{ fontFamily: "var(--font-nunito)", fontWeight: 800, color: "#f0f0f0" }}
          >
            What we stand for
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl p-7"
              style={{
                backgroundColor: "rgba(255,255,255,0.02)",
                border: `1px solid ${pillar.color}25`,
                boxShadow: `0 0 20px ${pillar.color}10`,
              }}
            >
              <div className="text-4xl mb-4">{pillar.emoji}</div>
              <h3
                className="text-xl mb-3"
                style={{
                  fontFamily: "var(--font-nunito)",
                  fontWeight: 800,
                  color: pillar.color,
                }}
              >
                {pillar.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "rgba(240,240,240,0.6)", fontFamily: "var(--font-inter)" }}
              >
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 text-center">
        <div className="max-w-lg mx-auto">
          <h3
            className="text-3xl mb-4"
            style={{ fontFamily: "var(--font-nunito)", fontWeight: 800, color: "#f0f0f0" }}
          >
            Ready to start the adventure?
          </h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Link
              href="/characters"
              className="px-8 py-4 rounded-2xl text-base font-medium inline-block transition-all duration-200"
              style={{
                backgroundColor: "#f5c842",
                color: "#0d1117",
                fontFamily: "var(--font-nunito)",
                fontWeight: 800,
              }}
            >
              Meet the Characters
            </Link>
            <Link
              href="/shop"
              className="px-8 py-4 rounded-2xl text-base font-medium inline-block transition-all duration-200"
              style={{
                backgroundColor: "transparent",
                color: "#4ecdc4",
                border: "2px solid rgba(78,205,196,0.4)",
                fontFamily: "var(--font-nunito)",
                fontWeight: 700,
              }}
            >
              Visit the Shop
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
