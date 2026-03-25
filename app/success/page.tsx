import Link from "next/link";

export default function SuccessPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-6"
      style={{ backgroundColor: "#0d1117" }}
    >
      {/* Glow overlay */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(78,205,196,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-lg mx-auto text-center py-20">
        {/* Celebration emoji */}
        <div
          className="text-8xl mb-6"
          style={{ animation: "float 3s ease-in-out infinite" }}
        >
          🌟
        </div>

        {/* Sparkles */}
        <div className="flex justify-center gap-4 mb-6">
          {["✨", "🐉", "✦", "🧚‍♀️", "✨"].map((s, i) => (
            <span
              key={i}
              style={{
                fontSize: i === 2 ? "1.2rem" : "1.6rem",
                animation: `sparkle 2.5s ease-in-out ${i * 0.4}s infinite`,
                color: i % 2 === 0 ? "#f5c842" : "#4ecdc4",
              }}
            >
              {s}
            </span>
          ))}
        </div>

        {/* Thank you heading */}
        <h1
          className="text-5xl sm:text-6xl mb-4"
          style={{
            fontFamily: "var(--font-nunito)",
            fontWeight: 800,
            background: "linear-gradient(135deg, #f5c842 0%, #4ecdc4 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          You&apos;re all set!
        </h1>

        <p
          className="text-xl mb-4 leading-relaxed"
          style={{ color: "rgba(240,240,240,0.75)", fontFamily: "var(--font-inter)" }}
        >
          Thank you for your purchase! Your download should be on its way to your inbox right now.
        </p>

        <p
          className="text-base mb-10"
          style={{ color: "rgba(240,240,240,0.5)", fontFamily: "var(--font-inter)" }}
        >
          Lumie, Nixie, and Bramble are cheering you on! 🎉 We hope the activities bring warmth, understanding, and a little bit of Glowwood magic into your home.
        </p>

        {/* Card */}
        <div
          className="rounded-2xl p-7 mb-10 text-left"
          style={{
            backgroundColor: "rgba(78,205,196,0.06)",
            border: "1px solid rgba(78,205,196,0.2)",
          }}
        >
          <h3
            className="text-base mb-3"
            style={{ fontFamily: "var(--font-nunito)", fontWeight: 800, color: "#4ecdc4" }}
          >
            What happens next?
          </h3>
          <ul className="space-y-2">
            {[
              "Check your email for your download link",
              "Print the pages at home (any standard printer works!)",
              "Grab some crayons and get started with your little one",
              "Share your creations with us on Instagram @heylumie ✨",
            ].map((step) => (
              <li
                key={step}
                className="text-sm flex items-start gap-3"
                style={{ color: "rgba(240,240,240,0.65)", fontFamily: "var(--font-inter)" }}
              >
                <span style={{ color: "#4ecdc4", flexShrink: 0 }}>✦</span>
                {step}
              </li>
            ))}
          </ul>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/shop"
            className="px-8 py-4 rounded-2xl text-base font-medium inline-block transition-all duration-200"
            style={{
              backgroundColor: "#f5c842",
              color: "#0d1117",
              fontFamily: "var(--font-nunito)",
              fontWeight: 800,
              boxShadow: "0 0 25px rgba(245,200,66,0.25)",
            }}
          >
            Shop More Activities
          </Link>
          <Link
            href="/"
            className="px-8 py-4 rounded-2xl text-base font-medium inline-block transition-all duration-200"
            style={{
              backgroundColor: "transparent",
              color: "#4ecdc4",
              border: "2px solid rgba(78,205,196,0.4)",
              fontFamily: "var(--font-nunito)",
              fontWeight: 700,
            }}
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
