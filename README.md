# ksbtrucking.com
Source for https://ksbtrucking.com (Vite + React, SSR prerender). Hosting: Cloudflare Pages project `ksbtrucking` (ITRS account).
Deploy: push to `main` -> GitHub Actions `.github/workflows/deploy.yml` -> `npm ci && npm run build` (KSB_LAUNCH=1) -> `wrangler pages deploy dist`. Other branches deploy as previews.
