import { HeroPreview } from "@/components/hero-preview";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Casual Hero Preview | Michelle Ching", "Compare Michelle Ching’s casual portrait in her existing hero design.", "/hero-preview/casual", false);

export default function CasualHeroPreview() {
  return <HeroPreview portrait="casual" />;
}
