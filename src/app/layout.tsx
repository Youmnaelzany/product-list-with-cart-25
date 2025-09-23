import type { Metadata } from "next";
import { Red_Hat_Text } from "next/font/google";

import "./globals.css";

const redHatText = Red_Hat_Text({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Desserts Product List App",
  description:
    "Browse a curated selection of delicious desserts, view details, and add your favorites to the shopping cart in this modern product list app.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${redHatText.className} antialiased`}>{children}</body>
    </html>
  );
}
