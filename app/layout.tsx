import type { Metadata } from "next";
import { Nunito, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://heylumie.org";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Lumie & Friends — Where Feelings Glow",
    template: "%s | Lumie & Friends",
  },
  description:
    "Printable activity bundles and resources to help children name, understand, and express their feelings — featuring Lumie, Nixie, and Bramble from the magical Glowwood.",
  keywords: [
    "children emotions",
    "printable activities",
    "feelings worksheets",
    "social emotional learning",
    "kids mindfulness",
    "neurodivergent kids",
    "ADHD children activities",
    "autism parenting",
    "emotional literacy",
    "calm down corner",
  ],
  authors: [{ name: "Lumie & Friends" }],
  creator: "Lumie & Friends",
  openGraph: {
    title: "Lumie & Friends — Where Feelings Glow",
    description:
      "Printable activity bundles to help kids name, understand, and embrace every emotion — with magical Glowwood characters.",
    url: siteUrl,
    siteName: "Lumie & Friends",
    type: "website",
    images: [
      {
        url: "/images/lumie-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Lumie & Friends — Where Feelings Glow",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lumie & Friends — Where Feelings Glow",
    description:
      "Printable activity bundles to help kids name, understand, and embrace every emotion.",
    images: ["/images/lumie-hero.jpg"],
    creator: "@heylumie",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${inter.variable} h-full antialiased`}
      style={{ backgroundColor: "#0d1117" }}
    >
      <body
        className="min-h-full flex flex-col"
        style={{ backgroundColor: "#0d1117", color: "#f0f0f0" }}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
