import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Glowwood Shop",
  description:
    "Instant-download printable activity bundles for children ages 2–8. Designed to help kids name, understand, and embrace every emotion.",
  openGraph: {
    title: "The Glowwood Shop | Lumie & Friends",
    description:
      "Printable activity bundles featuring Lumie, Nixie, and Bramble. Instant download. Neurodivergent-friendly. Ages 2–8.",
  },
};

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
