import { notFound } from "next/navigation";
import { PublishForm } from "@/components/publish-form";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { getSiteUrl, pageMetadata, serializeJsonLd } from "@/lib/seo";

const title = "Publishing Studio | Michelle Ching";
const description = "Michelle Ching’s local publishing workspace for perspectives, ideas and papers. This workspace is not a public content page.";
export const metadata = pageMetadata(title, description, "/studio", false);

export default function StudioPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  const origin = getSiteUrl();
  return (
    <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd({ "@context": "https://schema.org", "@type": "WebPage", name: title, description, ...(origin ? { url: new URL("/studio", origin).href } : {}) }) }} /><SiteHeader /><main id="main" tabIndex={-1} className="studio wrap"><p className="eyebrow">YOUR LOCAL PUBLISHING STUDIO</p><h1>A home for your<br /><em>next perspective.</em></h1><p className="studio-intro">Choose a pillar and share a question, an idea, or a developed point of view. Start with a short piece, or add a PDF for longer writing. Your collection can grow with your thinking.</p><PublishForm /></main><SiteFooter /></>
  );
}
