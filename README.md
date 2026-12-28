# O.S Travel & Tours — ostravels.com

React + Vite site, prerendered to static HTML for SEO.
yg
- `npm run dev` — local dev server
- `npm run build` — builds, prerenders every route to `dist/<path>/index.html` and regenerates the sitemaps
- Content lives in `src/data/` (countries, prices, articles); `scripts/prerender.js` is the static-HTML generator
- Redirects for legacy WordPress URLs live in `vercel.json`
live
