import { FEATURES, GUIDES, NICHES } from "./content";
import { LEGAL } from "./site";

/** Every page but home. The sitemap and the share images are made from this list. */
export const PAGES: { path: string; title: string }[] = [
  { path: "/features", title: "Features for creators and fan communities" },
  { path: "/creators", title: "A membership platform for creators" },
  { path: "/fans", title: "Get closer to the creators you love" },
  { path: "/how-it-works", title: "How Zexy works" },
  { path: "/pricing", title: "Zexy is free today" },
  { path: "/download", title: "Get Zexy on your phone" },
  { path: "/guides", title: "Guides for creators" },
  { path: "/faq", title: "Questions and answers" },
  { path: "/safety", title: "Safety on Zexy" },
  { path: "/about", title: "About Zexy" },
  { path: "/contact", title: "Contact Zexy" },
  { path: "/legal", title: "Legal and policies" },
  ...FEATURES.map((f) => ({ path: `/features/${f.slug}`, title: f.title })),
  ...NICHES.map((n) => ({ path: `/creators/${n.slug}`, title: n.title })),
  ...GUIDES.map((g) => ({ path: `/guides/${g.slug}`, title: g.title })),
  ...LEGAL.map((l) => ({ path: l.path, title: l.name })),
];
