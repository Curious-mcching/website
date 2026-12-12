import { notFound } from "next/navigation";
import Link from "next/link";
import { HomeHero } from "./home-hero";
import { HomeHeader } from "./home-header";
import { SiteFooter, SiteHeader } from "./site-shell";
import { CareerImpact } from "./leadership-options";
import { getSiteUrl, serializeJsonLd } from "@/lib/seo";

export function HeroPreview({ portrait }: { portrait: "professional" | "casual" }) {
  if (process.env.NODE_ENV !== "development") notFound();
  const origin = getSiteUrl();
  const name = portrait === "professional" ? "Professional portrait" : "Casual portrait";
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd({ "@context": "https://schema.org", "@type": "WebPage", name: `${name} hero preview | Michelle Ching`, description: "A local design preview comparing Michelle Ching’s hero portraits.", ...(origin ? { url: new URL(`/hero-preview/${portrait}`, origin).href } : {}) }) }} />
      <HomeHeader><SiteHeader anchorId="preview-header" /></HomeHeader>
      <main id="main" tabIndex={-1} className="editorial-home">
        <HomeHero portrait={portrait} preview />
        <nav className="hero-preview-switch wrap" aria-label="Compare hero portraits">
          <Link className="text-link" href="/hero-preview/professional" aria-current={portrait === "professional" ? "page" : undefined}>Option 1 · Professional portrait</Link>
          <Link className="text-link" href="/hero-preview/casual" aria-current={portrait === "casual" ? "page" : undefined}>Option 2 · Casual portrait</Link>
          <Link className="text-link" href="/">Current homepage</Link>
        </nav>
        <CareerImpact />
      </main>
      <SiteFooter />
    </>
  );
}
