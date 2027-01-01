# Zexy website

The public site at https://zexy.live: static Next.js pages, one hand-written stylesheet, no tracking.

- `lib/site.ts`: company details, contact email, Play Store link, grievance officer, legal pages and their short summaries
- `lib/content.ts`: text for features, creator types, guides and questions. A new entry becomes a page and joins the sitemap
- `lib/extras.ts`: the second half of those pages (facts, ideas, checklists, more questions) and the explanations under each policy. Every entry in `content.ts` and `LEGAL` needs one. Keep the policy answers in step with the policies
- `lib/pages.ts`: every page, used by the sitemap and the share images. Add new pages here
- `components/ui.tsx`: header, footer and shared sections, including photo grids, tabs and checklists that need no JavaScript. Nothing on the site scrolls sideways. `components/Icon.tsx`: icons, and which page gets which. `components/Screens.tsx`: drawn app screens
- `app/`: pages. `app/og`: draws one share image per page
- `public/photos/`: CC0 or public domain photos from Wikimedia Commons; `zexy_api/seed_demo/manifest.json` has each source. `stage.svg` is our own drawing
- `scripts/static.mjs`: runs after the build and removes all JavaScript from `out/`, so a page that needs client code will not work here. It also fails the build on a broken link, `#anchor` or image
- `netlify.toml`: security headers and redirects, including `zexy.live/@username` to the fan website

```bash
npm install
npm run dev
npm run lint && npm run build
```

Only describe what the product does today. Limits quoted on `/features` and in `lib/extras.ts` (media length, one plan, three products, three social links) come from the creator app's `lib/mediaType.ts` and the API's `app/core/tier_limits.py`; update both sides together. When the API changes what it stores, who sees it or how long it is kept, update `/privacy-policy`, `/cookie-policy` and `/delete-account`. Renew `public/.well-known/security.txt` before it expires. When payments start, update `Status` in `components/ui.tsx`, `/pricing`, the FAQs, `/refund-policy`, `/terms-of-service` and `/creator-terms`.
