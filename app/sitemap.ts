import type { MetadataRoute } from "next";
import { PAGES } from "@/lib/pages";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...PAGES.map((p) => p.path)].map((path) => ({ url: SITE + path }));
}
