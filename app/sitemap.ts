import type { MetadataRoute } from "next";
import { FEATURES, GUIDES, NICHES } from "@/lib/content";
import { LEGAL, SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...[
      "",
      "/features",
      "/creators",
      "/fans",
      "/how-it-works",
      "/pricing",
      "/download",
      "/guides",
      "/faq",
      "/safety",
      "/about",
      "/contact",
      "/legal",
    ],
    ...FEATURES.map((f) => `/features/${f.slug}`),
    ...NICHES.map((n) => `/creators/${n.slug}`),
    ...GUIDES.map((g) => `/guides/${g.slug}`),
    ...LEGAL.map((l) => l.path),
  ].map((path) => ({ url: SITE + path }));
}
