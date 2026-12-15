# Garage Reboot website

Static, SEO-first site for Garage Reboot (Calgary junk removal and garage cleanouts).

- `site/data.mjs`: all content (services, guides, towns, prices, local disposal facts with sources)
- `site/build.mjs`: generates one real HTML page per URL into `dist/`, plus sitemap, robots and llms.txt
- `site/styles.css`, `site/app.js`: inlined CSS and a tiny script (before/after slider, form, GA4 events)
- `vercel.json`: build settings, 301s for retired town pages, cache headers

```bash
npm install
npm run build      # writes dist/
npx serve dist     # preview
```

The quote form posts to Web3Forms. The key comes from the `VITE_WEB3FORMS_KEY` env var at build time.
To move to a custom domain, set `SITE_URL` (env var) and redeploy; canonicals, sitemap and schema follow it.

Content rules: no fabricated reviews or testimonials, no thin look-alike town pages. A town page only exists
when it has real local information (sourced) and real search demand.
