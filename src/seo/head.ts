import { content, photos, portrait } from '@/content'
import type { PageMeta } from '@/types'

const { site, author, pages, about } = content

const normalize = (path: string) => (path.endsWith('/') ? path : `${path}/`)

export function findPage(path: string): PageMeta {
  return pages.find((page) => page.path === normalize(path)) ?? pages[pages.length - 1]
}

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const person = {
  '@type': 'Person',
  name: author.name,
  jobTitle: author.tagline,
  url: site.url,
  sameAs: [`https://www.instagram.com/${author.instagram.replace('@', '')}/`],
}

function contactData(page: PageMeta) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    url: `${site.url}${page.path}`,
    mainEntity: {
      ...person,
      email: author.email || undefined,
      telephone: author.phone || undefined,
    },
  }
}

function profileData(page: PageMeta) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${site.url}${page.path}`,
    mainEntity: { ...person, description: about.bio.slice(0, 2).join(' ') },
  }
}

function galleryData() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', name: site.name, url: site.url, inLanguage: 'pl' },
      person,
      {
        '@type': 'ImageGallery',
        url: `${site.url}/`,
        image: photos.map((photo) => ({
          '@type': 'ImageObject',
          name: photo.title ?? photo.alt,
          description: photo.alt,
          contentUrl: `${site.url}/photos/${photo.slug}-${photo.widths[photo.widths.length - 1]}.webp`,
          creator: { '@type': 'Person', name: author.name },
          creditText: author.name,
        })),
      },
    ],
  }
}

const structuredData: Record<string, (page: PageMeta) => object> = {
  '/': galleryData,
  '/o-mnie/': profileData,
  '/kontakt/': contactData,
}

/** Znaczniki <head> wstawiane do statycznego HTML podczas builda. */
export function renderHead(page: PageMeta): string {
  const title = escapeHtml(page.title)
  const description = escapeHtml(page.description)
  const tags = [`<title>${title}</title>`, `<meta name="description" content="${description}" />`]
  if (page.noindex) return [...tags, '<meta name="robots" content="noindex" />'].join('\n    ')

  const url = `${site.url}${page.path}`
  tags.push(
    `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="pl_PL" />',
    `<meta property="og:site_name" content="${escapeHtml(site.name)}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    '<meta name="twitter:card" content="summary_large_image" />'
  )
  const cover = page.path === '/o-mnie/' ? portrait : photos[0]
  if (cover) {
    tags.push(`<meta property="og:image" content="${site.url}/photos/${cover.slug}-og.jpg" />`)
  }
  const data = structuredData[page.path]?.(page)
  if (data) {
    const json = JSON.stringify(data).replace(/</g, '\\u003c')
    tags.push(`<script type="application/ld+json">${json}</script>`)
  }
  return tags.join('\n    ')
}
