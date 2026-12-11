import type { Metadata } from "next";
import localFont from "next/font/local";
import { getSiteUrl } from "@/lib/seo";
import "./globals.css";
import "./editorial.css";

const rubik = localFont({
  src: [
    { path: "./fonts/Rubik-Variable.ttf", weight: "300 900", style: "normal" },
    { path: "./fonts/Rubik-Italic-Variable.ttf", weight: "300 900", style: "italic" },
  ],
  variable: "--font-rubik",
  display: "swap",
  fallback: ["Arial", "Helvetica", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: "Michelle Ching | Marketing Leadership",
  description:
    "Senior marketing leadership for growth and transformation, grounded in customer insight, clear strategy and commercial discipline.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${rubik.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col"><a className="skip-link" href="#main">Skip to main content</a>{children}</body>
    </html>
  );
}
