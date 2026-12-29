// Turns the built app into one ready-made HTML file per page, so search engines, WhatsApp
// previews and slow phones get the full content before any JavaScript runs.
import { readFile, readdir, rm, writeFile, mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { NOT_FOUND, PAGES, pageMeta, render } from '../.ssr/entry-server.js'

// Netlify sets URL while building. For a manual upload, run: SITE_URL=https://your-site npm run build
const site = (process.env.SITE_URL || process.env.URL || '').replace(/\/$/, '')
const template = await readFile('dist/index.html', 'utf8')
const files = await readdir('dist/assets')
const FONTS = {
  'en-IN': ['marcellus-latin-400', 'hind-latin-400'],
  'hi-IN': ['hind-devanagari-600', 'hind-devanagari-400'],
}
const preload = (lang) =>
  FONTS[lang]
    .map((name) => files.find((file) => file.startsWith(`${name}-normal-`) && file.endsWith('.woff2')))
    .filter(Boolean)
    .map((file) => `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`)

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

for (const path of [...PAGES, ...NOT_FOUND]) {
  const { title, description, brand, htmlLang, versions } = pageMeta(path)
  const missing = NOT_FOUND.includes(path)
  const head = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escape(brand)}" />`,
    `<meta property="og:locale" content="${htmlLang.replace('-', '_')}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:image" content="${site}/og.jpg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    site && !missing && `<link rel="canonical" href="${site}${path}" />`,
    ...(site && !missing ? versions.map((page) => `<link rel="alternate" hreflang="${page.lang}" href="${site}${page.path}" />`) : []),
    missing && `<meta name="robots" content="noindex" />`,
    ...preload(htmlLang),
  ].filter(Boolean)

  const file = join('dist', path === '/' ? 'index.html' : `${path}.html`)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(
    file,
    template.replace('lang="en-IN"', `lang="${htmlLang}"`).replace('<!--page-head-->', () => head.join('\n    ')).replace('<!--page-html-->', await render(path).then((html) => () => html)),
  )
}

await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ''}`)
if (site) {
  const urls = PAGES.map((path) => `  <url><loc>${site}${path}</loc></url>`).join('\n')
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
}
await rm('.ssr', { recursive: true, force: true })
console.log(`Prerendered ${PAGES.length} pages and the 404 pages${site ? ` for ${site}` : ' (no SITE_URL set, so link previews use a relative image)'}`)
