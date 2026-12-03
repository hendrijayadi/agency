import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agency — Studio desain & pengembangan digital",
  description:
    "Studio kecil untuk desain, pengembangan web, dan produk digital. Kami merancang dan membangun dari awal sampai rilis.",
  openGraph: {
    title: "Agency — Studio desain & pengembangan digital",
    description:
      "Studio kecil untuk desain, pengembangan web, dan produk digital.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
