import { HeroPreview } from "@/components/hero-preview";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Professional Hero Preview | Michelle Ching", "Compare Michelle Ching’s professional portrait in her existing hero design.", "/hero-preview/professional", false);

export default function ProfessionalHeroPreview() {
  return <HeroPreview portrait="professional" />;
}
