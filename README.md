# 4dtlia — HQ site

The **studio HQ page** of the *Hermes Autonomous Website OS*: introduces 4dtlia
(the multi-brand autonomous creative studio) and showcases its brand sites.

## Live

- **URL:** https://4dtlia.pages.dev (Cloudflare Pages, HTTPS)
- Cloudflare Pages project: `4dtlia`
- GitHub repo: https://github.com/4dtlia/4dtlia

## Stack

- Plain static **HTML** with **Tailwind via CDN** (no local build — keeps deploys
  reliable and on the free tier), same pattern as `brand-lumen`.
- Region-based i18n (en / zh-Hant): client-side detection (browser locale →
  timezone) with a manual 中/EN toggle persisted in `localStorage`.
- Hand-rolled `assets/site.css` / `assets/site.js`.

## Structure

```
index.html          HQ page — hero, brands, studio, how-it-runs, footer
assets/site.css     Shared styling (glow, rules, card lift)
assets/site.js      Nav, year, i18n dictionary + region detection
assets/og.svg       1200x630 OG image
llms.txt            LLM-readable site summary
```

## Brands section

- **Lumen** — live: https://lumen-ia.pages.dev
- **NOVA LAB** — coming soon (placeholder)
- **NEXUS** — coming soon (placeholder)

When a new brand goes live, edit its card in `index.html` (swap the
`brand_soon_*` keys for live content + a real link), commit, and redeploy.

## Deploy

Deployed to Cloudflare Pages with the direct-upload API flow (no wrangler).
See the `cloudflare-pages-direct-upload` skill for the 4-stage protocol
(upload-token → assets/upload → upsert-hashes → deployments, blake3-hashed).
