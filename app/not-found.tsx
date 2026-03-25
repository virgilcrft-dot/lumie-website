import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lost in the Glowwood",
  description: "This page couldn't be found — but Lumie can help you find your way home.",
};

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-6"
      style={{
        backgroundColor: "#0d1117",
        background:
          "radial-gradient(ellipse at center, rgba(78,205,196,0.07) 0%, #0d1117 65%)",
      }}
    >
      <div className="text-center max-w-lg mx-auto">
        {/* Lumie image */}
        <div className="flex justify-center mb-8">
          <div
            className="rounded-full overflow-hidden"
            style={{
              width: 160,
              height: 160,
              border: "3px solid rgba(245,200,66,0.35)",
              boxShadow: "0 0 40px rgba(245,200,66,0.25)",
            }}
          >
            <Image
              src="/images/lumie.png"
              alt="Lumie looking confused"
              width={160}
              height={160}
              className="object-cover w-full h-full"
              style={{ objectPosition: "top center" }}
              priority
            />
          </div>
        </div>

        {/* 404 badge */}
        <span
          className="inline-block text-sm font-medium px-4 py-2 rounded-full mb-6 uppercase tracking-widest"
          style={{
            backgroundColor: "rgba(245,200,66,0.1)",
            color: "#f5c842",
            border: "1px solid rgba(245,200,66,0.25)",
            fontFamily: "var(--font-inter)",
          }}
        >
          404 — Lost in the Glowwood
        </span>

        <h1
          className="text-4xl sm:text-5xl mb-4 leading-tight"
          style={{
            fontFamily: "var(--font-nunito)",
            fontWeight: 800,
            color: "#f0f0f0",
          }}
        >
          Lumie got a little lost<br />in the Glowwood...
        </h1>

        <p
          className="text-lg mb-10 leading-relaxed"
          style={{
            color: "rgba(240,240,240,0.6)",
            fontFamily: "var(--font-inter)",
          }}
        >
          Even magical creatures wander sometimes. The page you&apos;re looking
          for doesn&apos;t seem to exist — but don&apos;t worry, every glow
          finds its way home.
        </p>

        <Link
          href="/"
          className="inline-block px-8 py-4 rounded-2xl text-base font-medium transition-all duration-200"
          style={{
            backgroundColor: "#f5c842",
            color: "#0d1117",
            fontFamily: "var(--font-nunito)",
            fontWeight: 800,
            boxShadow: "0 0 30px rgba(245,200,66,0.3)",
          }}
        >
          Find your way home ✨
        </Link>

        <div className="mt-8 flex items-center justify-center gap-6 text-sm" style={{ fontFamily: "var(--font-inter)" }}>
          <Link href="/shop" style={{ color: "rgba(78,205,196,0.8)" }}>
            Visit the Shop →
          </Link>
          <Link href="/characters" style={{ color: "rgba(78,205,196,0.8)" }}>
            Meet the Characters →
          </Link>
        </div>
      </div>
    </div>
  );
}
