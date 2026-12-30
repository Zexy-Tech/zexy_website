# Zexy website

The public site at https://zexy.live: static Next.js pages, one hand-written stylesheet, no tracking.

- `lib/site.ts`: company details, contact email, Play Store link, grievance officer, list of legal pages
- `lib/content.ts`: text for features, creator types, guides and questions. A new entry becomes a page and joins the sitemap
- `components/ui.tsx`: header, footer and shared sections. `components/Screens.tsx`: drawn app screens
- `app/`: pages. `next.config.ts` sends `zexy.live/@username` to the fan website

```bash
npm install
npm run dev
npm run lint && npm run build
```

Only describe what the product does today. When payments start, update `Status` in `components/ui.tsx`, `/pricing`, the FAQs, `/refund-policy`, `/terms-of-service` and `/creator-terms`.
