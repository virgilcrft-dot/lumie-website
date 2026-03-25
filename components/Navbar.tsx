"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/characters", label: "Characters" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      className="sticky top-0 z-50"
      style={{
        backgroundColor: "rgba(13, 17, 23, 0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2"
            style={{ fontFamily: "var(--font-nunito)", fontWeight: 800 }}
          >
            <span className="text-2xl">✨</span>
            <span
              className="text-xl tracking-tight"
              style={{ color: "#f5c842" }}
            >
              Lumie &amp; Friends
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium transition-colors duration-200"
                style={{
                  fontFamily: "var(--font-inter)",
                  color: "rgba(240,240,240,0.75)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "#4ecdc4")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "rgba(240,240,240,0.75)")
                }
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/shop"
              className="px-5 py-2 rounded-2xl text-sm font-medium transition-all duration-200"
              style={{
                backgroundColor: "#f5c842",
                color: "#0d1117",
                fontFamily: "var(--font-nunito)",
                fontWeight: 700,
              }}
            >
              Shop Now
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-xl"
            style={{ color: "#f5c842" }}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden px-4 pb-4 pt-2 flex flex-col gap-2"
          style={{ backgroundColor: "rgba(13,17,23,0.97)" }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-3 rounded-xl text-sm font-medium"
              style={{
                color: "rgba(240,240,240,0.8)",
                fontFamily: "var(--font-inter)",
                backgroundColor: "rgba(255,255,255,0.04)",
              }}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/shop"
            className="px-4 py-3 rounded-xl text-sm font-medium text-center mt-2"
            style={{
              backgroundColor: "#f5c842",
              color: "#0d1117",
              fontFamily: "var(--font-nunito)",
              fontWeight: 700,
            }}
            onClick={() => setMobileOpen(false)}
          >
            Shop Now
          </Link>
        </div>
      )}
    </nav>
  );
}
