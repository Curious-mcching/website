import { getPovs } from "@/lib/povs";
import { PovLibrary } from "@/components/pov-library";
import { cacheTag } from "next/cache";

export async function PublishedLibrary() {
  "use cache";
  cacheTag("published-povs");
  const initialPovs = await getPovs().catch(() => null);
  return <PovLibrary initialPovs={initialPovs} />;
}
