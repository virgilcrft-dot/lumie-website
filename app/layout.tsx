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

export const metadata: Metadata = {
  title: "Lumie & Friends — Where feelings glow.",
  description:
    "Printable activity bundles and resources to help children name, understand, and express their feelings — featuring Lumie, Nixie, and Bramble from the magical Glowwood.",
  keywords: [
    "children emotions",
    "printable activities",
    "feelings worksheets",
    "social emotional learning",
    "kids mindfulness",
  ],
  openGraph: {
    title: "Lumie & Friends — Where feelings glow.",
    description:
      "Printable activity bundles to help kids understand their emotions, featuring magical Glowwood characters.",
    url: "https://heylumie.org",
    siteName: "Lumie & Friends",
    type: "website",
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
