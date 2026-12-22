// Runs after `vite build`. For every page in src/data.js it writes a static HTML file
// (dist/about/index.html, ...) with that page's own title, description, canonical link,
// structured data and fully rendered content, then writes dist/404.html and dist/sitemap.xml.
// The React app still takes over in the browser exactly as before.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

const { render, pages, profile, siteUrl, work, education } = await import(
  pathToFileURL(join(ssrDir, 'entry-server.js')).href
)

const template = readFileSync(join(dist, 'index.html'), 'utf8')
const today = new Date().toISOString().slice(0, 10)
const image = `${siteUrl}/prashant-singh.jpg`
const urlFor = (path) => siteUrl + (path === '/' ? '/' : path)
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// ---------- Structured data (schema.org) ----------
const person = {
  '@type': 'Person',
  '@id': `${siteUrl}/#person`,
  name: profile.name,
  url: `${siteUrl}/`,
  image,
  jobTitle: work.role,
  description: pages[0].description,
  email: `mailto:${profile.email}`,
  worksFor: { '@type': 'Organization', name: work.company },
  alumniOf: { '@type': 'CollegeOrUniversity', name: education[0].school },
  address: { '@type': 'PostalAddress', addressLocality: 'Lucknow', addressRegion: 'Uttar Pradesh', addressCountry: 'IN' },
  sameAs: [profile.linkedin, profile.github],
  knowsAbout: ['Full-stack web development', 'React', 'Node.js', 'Astro', 'Cloudflare Workers', 'PostgreSQL', 'Python', 'JavaScript', 'TypeScript'],
}

const website = {
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  url: `${siteUrl}/`,
  name: profile.name,
  alternateName: ['prashant4u', `${profile.name} Portfolio`],
  inLanguage: 'en',
  publisher: { '@id': person['@id'] },
}

function structuredData(page) {
  const webPage = {
    '@type': page.path === '/' ? 'ProfilePage' : 'WebPage',
    '@id': `${urlFor(page.path)}#webpage`,
    url: urlFor(page.path),
    name: page.title,
    description: page.description,
    isPartOf: { '@id': website['@id'] },
    inLanguage: 'en',
    ...(page.path === '/' ? { mainEntity: { '@id': person['@id'] } } : { about: { '@id': person['@id'] } }),
  }
  const graph = [website, person, webPage]
  if (page.path !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: page.label, item: urlFor(page.path) },
      ],
    })
  }
  // "<" is escaped so the JSON can never close the script tag early.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
}

// ---------- HTML ----------
function setMeta(html, attr, key, content) {
  const tag = `<meta ${attr}="${key}" content="${esc(content)}" />`
  const re = new RegExp(`<meta\\s+${attr}="${key}"[^>]*>`)
  return re.test(html) ? html.replace(re, tag) : html.replace('</head>', `  ${tag}\n  </head>`)
}

function buildHtml({ page, body, noindex = false }) {
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>`)
  html = setMeta(html, 'name', 'description', page.description)
  html = setMeta(html, 'property', 'og:title', page.title)
  html = setMeta(html, 'property', 'og:description', page.description)
  html = setMeta(html, 'property', 'og:url', urlFor(page.path))
  html = setMeta(html, 'property', 'og:image', image)
  html = setMeta(html, 'property', 'og:site_name', profile.name)
  html = setMeta(html, 'name', 'twitter:title', page.title)
  html = setMeta(html, 'name', 'twitter:description', page.description)
  html = setMeta(html, 'name', 'twitter:image', image)

  const head = noindex
    ? ['<meta name="robots" content="noindex" />']
    : [
        `<link rel="canonical" href="${urlFor(page.path)}" />`,
        `<script type="application/ld+json">${structuredData(page)}</script>`,
      ]
  html = html.replace('</head>', `  ${head.join('\n    ')}\n  </head>`)

  if (!html.includes('<div id="root"></div>')) throw new Error('index.html has no empty #root to fill')
  return html.replace('<div id="root"></div>', `<div id="root">${body}</div>`)
}

function write(file, content) {
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, content)
  console.log(`  prerendered ${file.slice(dist.length + 1).replace(/\\/g, '/')}`)
}

for (const page of pages) {
  const file = page.path === '/' ? join(dist, 'index.html') : join(dist, page.path.slice(1), 'index.html')
  write(file, buildHtml({ page, body: render(page.path) }))
}

// Unknown URLs: Vercel serves this with a real 404 status.
write(
  join(dist, '404.html'),
  buildHtml({
    page: { path: '/404', title: `Page not found | ${profile.name}`, description: 'This page does not exist.' },
    body: render('/404'),
    noindex: true,
  }),
)

// ---------- Sitemap ----------
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (p) => `  <url>
    <loc>${urlFor(p.path)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${p.path === '/' ? '1.0' : '0.8'}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`
write(join(dist, 'sitemap.xml'), sitemap)

rmSync(ssrDir, { recursive: true, force: true })
