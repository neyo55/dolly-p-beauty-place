import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Dolly P. Beauty Place | Cosmetics & Perfume Store",
    template: "%s | Dolly P. Beauty Place",
  },
  description:
    "Discover skincare, cosmetics, perfumes, roll-on, body sprays and everyday beauty essentials at Dolly P. Beauty Place, Ikorodu, Lagos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}