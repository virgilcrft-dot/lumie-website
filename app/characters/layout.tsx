import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meet the Glowwood Characters",
  description:
    "Meet Lumie, Nixie, and Bramble — three magical friends from the Glowwood who help children name, understand, and embrace every emotion.",
  openGraph: {
    title: "Meet the Glowwood Characters | Lumie & Friends",
    description:
      "Lumie the Glowling, Nixie the Tidesprite, and Bramble the Thornling — your child's emotional wellness companions.",
  },
};

export default function CharactersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
