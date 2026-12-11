import { writeFile } from "node:fs/promises";
import env from "@next/env";
import { discoveryFiles, getSiteUrl } from "../src/lib/seo.ts";

env.loadEnvConfig(process.cwd(), process.argv.includes("--development"));
const origin = getSiteUrl();
if (!origin && process.argv.includes("--require-url")) {
  throw new Error("Set SITE_URL to your confirmed public domain before building. No public domain has been invented.");
}
const files = discoveryFiles(origin);
await Promise.all([
  writeFile(new URL("../public/robots.txt", import.meta.url), files.robots),
  writeFile(new URL("../public/llms.txt", import.meta.url), files.llms),
]);
console.log(origin ? "Generated robots.txt and llms.txt for the configured public domain." : "Generated crawler permissions and relative section links. Sitemap and canonical URLs await SITE_URL.");
