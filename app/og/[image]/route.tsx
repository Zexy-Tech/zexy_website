import { readFileSync } from "node:fs";
import { ImageResponse } from "next/og";
import { PAGES } from "@/lib/pages";
import { ogImage } from "@/lib/site";

// Draws the 1200 by 630 picture shown when a page is shared. One file per page, made at build time.
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => PAGES.map(({ path }) => ({ image: ogImage(path).replace("/og/", "") }));

export async function GET(_: Request, { params }: { params: Promise<{ image: string }> }) {
  const { image } = await params;
  const { title } = PAGES.find(({ path }) => ogImage(path) === `/og/${image}`)!;
  const mark = `data:image/png;base64,${readFileSync("public/icon-512.png").toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: 72,
          background: "linear-gradient(120deg, #061a52, #0b57f0)",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 48 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={mark} alt="" width={88} height={88} style={{ borderRadius: 20 }} />
          zexy
        </div>
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.1, maxWidth: 1000 }}>{title}</div>
        <div style={{ display: "flex", fontSize: 32, color: "#8fe9f7" }}>zexy.live</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
