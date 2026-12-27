# PHYSIOTHERAPY AT HOME

Static React + Vite + TypeScript site. No API key or backend is required.

## Local development

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
```

Vite builds the frontend into `dist/`; the SEO generator then creates standalone HTML pages, sitemap, robots.txt and llms files in that directory.

## Cloudflare Workers

- Production branch: main
- Root directory: /
- Build command: leave blank (Wrangler runs npm run build automatically)
- Deploy command: npx wrangler deploy

Wrangler runs the build from `wrangler.jsonc` automatically, then publishes `dist/`.

For Cloudflare Pages instead, use the React (Vite) preset, the same build command and output directory `dist`.

**Booking form:** Existing requests are kept in the visitor's browser only, not sent to a clinic or server. There is no online booking backend.
