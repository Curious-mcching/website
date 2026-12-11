import type { MetadataRoute } from "next";
import { getSiteUrl, publicSitemap } from "@/lib/seo";
import { getPovs } from "@/lib/povs";
import { cacheTag } from "next/cache";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheTag("published-povs");
  const origin = getSiteUrl();
  if (!origin) return [];
  const povs = await getPovs();
  return publicSitemap(origin, povs);
}
