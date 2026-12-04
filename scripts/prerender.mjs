import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
const LAUNCH = process.env.KSB_LAUNCH === '1'
const B = LAUNCH ? '/' : '/ksb-trucking-preview/'
const { render } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.mjs')).href)
let html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
html = html.replace('<div id="root"></div>', `<div id="root">${render()}</div>`)
// inline the stylesheet (one request less, faster LCP)
html = html.replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/, (m, href) => {
  const f = path.join(dist, href.slice(B.length))
  return `<style>${fs.readFileSync(f, 'utf8')}</style>`
})
const IM = JSON.parse(fs.readFileSync(path.join(root, 'src/data/images.json'), 'utf8')).hero
const ss = IM.ws.map((w) => `${B}img/hero-${w}.avif ${w}w`).join(', ')
html = html.replace('<!--HERO_PRELOAD-->', `<link rel="preload" as="image" type="image/avif" imagesrcset="${ss}" imagesizes="100vw" fetchpriority="high" />`)
if (LAUNCH) {
  const ORIGIN = 'https://ksbtrucking.com/' // GitHub Pages, org Itrapidsupport/ksbtrucking-site (apex custom domain, www CNAME)
  html = html.split('https://naukhangreenwin.github.io/ksb-trucking-preview/').join(ORIGIN)
  html = html.replace('<meta name="robots" content="noindex, nofollow" />', '<meta name="robots" content="index, follow" />')
  html = html.replace('<meta property="og:locale"', `<meta property="og:url" content="${ORIGIN}" />\n    <meta property="og:locale"`)
  fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}sitemap.xml\n`)
  const today = new Date().toISOString().slice(0, 10)
  fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${ORIGIN}</loc><lastmod>${today}</lastmod></url>\n</urlset>\n`)
  fs.writeFileSync(path.join(dist, 'CNAME'), 'ksbtrucking.com\n')
  if (/noindex|github\.io|ksb-trucking-preview/.test(html)) throw new Error('launch build still has preview strings')
}
fs.writeFileSync(path.join(dist, 'index.html'), html)
console.log('prerendered', html.length)
