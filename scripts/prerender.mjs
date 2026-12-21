// Zapisuje gotowy HTML każdej podstrony oraz sitemap.xml i robots.txt w dist/.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { PHOTO_DIR } from './config.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST = path.join(ROOT, 'dist')
const SSR = path.join(ROOT, 'node_modules/.tmp/ssr')

const { render, renderHead, pages, siteUrl } = await import(
  pathToFileURL(path.join(SSR, 'entry-server.js')).href
)
let template = await readFile(path.join(DIST, 'index.html'), 'utf8')

// Mały arkusz stylów wstawiamy do HTML, żeby nie blokował pierwszego wyświetlenia
const stylesheet = template.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/)
if (stylesheet) {
  const css = await readFile(path.join(DIST, stylesheet[1]), 'utf8')
  template = template.replace(stylesheet[0], () => `<style>${css}</style>`)
}

for (const page of pages) {
  const html = template
    .replace(/<title>.*?<\/title>/s, () => renderHead(page))
    .replace('<div id="root"></div>', () => `<div id="root">${render(page.path)}</div>`)
  const output = page.noindex
    ? path.join(DIST, '404.html')
    : path.join(DIST, page.path, 'index.html')
  await mkdir(path.dirname(output), { recursive: true })
  await writeFile(output, html)
}

const urls = pages
  .filter((page) => !page.noindex)
  .map((page) => `  <url><loc>${siteUrl}${page.path}</loc></url>`)
await writeFile(
  path.join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
)
await writeFile(
  path.join(DIST, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
)
// Oryginały służą tylko do generowania wersji webowych — nie publikujemy ich.
await rm(path.join(DIST, PHOTO_DIR), { recursive: true, force: true })

if (siteUrl.includes('example.com')) {
  console.warn('! Ustaw prawdziwą domenę w content.json → site.url przed publikacją')
}
console.log(`Prerender gotowy: ${pages.length} stron`)
