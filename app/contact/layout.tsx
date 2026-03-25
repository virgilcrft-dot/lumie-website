import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Have a question about our bundles, want to collaborate, or just want to share how your child is doing? We'd love to hear from you.",
  openGraph: {
    title: "Contact | Lumie & Friends",
    description:
      "Reach out to the Lumie & Friends team with any questions or collaboration requests.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
