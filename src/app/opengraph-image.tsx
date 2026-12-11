import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { socialImageAlt } from "@/lib/seo";

export const alt = socialImageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function SocialImage() {
  const portrait = await readFile(join(process.cwd(), "public/images/michelle-ching-2025.jpg"));

  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", padding: 56, gap: 48, alignItems: "center", background: "#221b38", color: "#e8e4f0", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", flex: 1, flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 24, color: "#80afa5", marginBottom: 28 }}>CLEAR STRATEGY. HANDS-ON LEADERSHIP.</div>
        <div style={{ display: "flex", fontSize: 72, fontWeight: 500, lineHeight: 1.1 }}>Michelle Ching</div>
        <div style={{ display: "flex", fontSize: 42, color: "#80afa5", marginTop: 30 }}>Senior Marketing Leadership</div>
        <div style={{ display: "flex", fontSize: 30, marginTop: 12 }}>Growth &amp; Transformation</div>
        <div style={{ display: "flex", fontSize: 23, lineHeight: 1.5, marginTop: 28 }}>Also open to select fractional &amp; advisory work.</div>
        <div style={{ display: "flex", fontSize: 23, color: "#bfd86c", marginTop: 38 }}>michelleching.ca</div>
      </div>
      {/* This image is rendered into a PNG by ImageResponse, not into the page DOM. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`data:image/jpeg;base64,${portrait.toString("base64")}`} alt="Michelle Ching" width={360} height={480} style={{ objectFit: "cover", borderRadius: 24 }} />
    </div>,
    size,
  );
}
