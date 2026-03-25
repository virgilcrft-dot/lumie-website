import Link from "next/link";

const navColumns = [
  {
    title: "Explore",
    links: [
      { href: "/", label: "Home" },
      { href: "/characters", label: "Characters" },
      { href: "/resources", label: "Resources" },
      { href: "/about", label: "About" },
    ],
  },
  {
    title: "Shop",
    links: [
      { href: "/shop", label: "All Products" },
      { href: "/shop?category=activity-bundles", label: "Activity Bundles" },
      { href: "/shop?category=sticker-sheets", label: "Sticker Sheets" },
    ],
  },
  {
    title: "Connect",
    links: [
      { href: "/contact", label: "Contact Us" },
      { href: "https://instagram.com/heylumie", label: "Instagram" },
      { href: "https://tiktok.com/@heylumie", label: "TikTok" },
      { href: "https://youtube.com/@heylumie", label: "YouTube" },
    ],
  },
];

const socialLinks = [
  {
    href: "https://instagram.com/heylumie",
    label: "Instagram",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
      </svg>
    ),
  },
  {
    href: "https://tiktok.com/@heylumie",
    label: "TikTok",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/>
      </svg>
    ),
  },
  {
    href: "https://youtube.com/@heylumie",
    label: "YouTube",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
        <polygon fill="#0d1117" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
      </svg>
    ),
  },
  {
    href: "https://pinterest.com/heylumie",
    label: "Pinterest",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#080c10",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* Tagline strip */}
      <div
        className="py-4 px-6 text-center"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}
      >
        <p
          className="text-sm italic"
          style={{
            color: "rgba(245,200,66,0.6)",
            fontFamily: "var(--font-nunito)",
            fontWeight: 700,
          }}
        >
          Every feeling has a glow. ✨
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl">✨</span>
              <span
                className="text-xl"
                style={{
                  fontFamily: "var(--font-nunito)",
                  fontWeight: 800,
                  color: "#f5c842",
                }}
              >
                Lumie &amp; Friends
              </span>
            </Link>
            <p
              className="text-sm leading-relaxed mb-6"
              style={{
                color: "rgba(240,240,240,0.5)",
                fontFamily: "var(--font-inter)",
              }}
            >
              Where feelings glow. Printable activities for little hearts
              learning big emotions.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3 flex-wrap">
              {socialLinks.map(({ href, label, svg }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.06)",
                    color: "rgba(240,240,240,0.5)",
                  }}
                >
                  {svg}
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {navColumns.map((col) => (
            <div key={col.title}>
              <h4
                className="text-sm font-medium mb-4 uppercase tracking-widest"
                style={{
                  color: "#4ecdc4",
                  fontFamily: "var(--font-nunito)",
                  fontWeight: 700,
                }}
              >
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors duration-200"
                      style={{
                        color: "rgba(240,240,240,0.5)",
                        fontFamily: "var(--font-inter)",
                      }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p
            className="text-xs"
            style={{
              color: "rgba(240,240,240,0.35)",
              fontFamily: "var(--font-inter)",
            }}
          >
            &copy; 2026 Lumie &amp; Friends. All rights reserved.
          </p>
          <p
            className="text-xs"
            style={{
              color: "rgba(240,240,240,0.25)",
              fontFamily: "var(--font-inter)",
            }}
          >
            Made with ✨ for little hearts
          </p>
        </div>
      </div>
    </footer>
  );
}
