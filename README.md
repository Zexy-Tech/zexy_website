# Zexy website

The public site at https://zexy.live: static Next.js pages, one hand-written stylesheet, no tracking.

- `lib/site.ts`: company details, contact email, Play Store link, grievance officer, legal pages and their short summaries
- `lib/content.ts`: text for features, creator types, guides and questions. A new entry becomes a page and joins the sitemap
- `components/ui.tsx`: header, footer and shared sections. `components/Screens.tsx`: drawn app screens
- `app/`: pages
- `scripts/static.mjs`: runs after the build and removes all JavaScript from `out/`, so a page that needs client code will not work here
- `netlify.toml`: security headers and redirects, including `zexy.live/@username` to the fan website

```bash
npm install
npm run dev
npm run lint && npm run build
```

Only describe what the product does today. When the API changes what it stores, who sees it or how long it is kept, update `/privacy-policy`, `/cookie-policy` and `/delete-account`. Renew `public/.well-known/security.txt` before it expires. When payments start, update `Status` in `components/ui.tsx`, `/pricing`, the FAQs, `/refund-policy`, `/terms-of-service` and `/creator-terms`.
