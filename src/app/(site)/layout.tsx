import type { Metadata } from "next";
import "@fontsource-variable/inter-tight/wght.css";
import "@fontsource-variable/geist-mono/wght.css";
import "./site.css";

export const metadata: Metadata = {
  title: "Lumen: design and engineering studio",
  description: "A design and engineering studio taking products from first sketch to launch, for founders and product teams worldwide.",
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
