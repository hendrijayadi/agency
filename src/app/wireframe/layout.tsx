import type { Metadata } from "next";
import "@fontsource-variable/schibsted-grotesk";
import "./wireframe.css";

export const metadata: Metadata = {
  title: "Studio wireframe (v1)",
  robots: { index: false, follow: false },
};

export default function WireframeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
