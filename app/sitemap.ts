import type { MetadataRoute } from 'next'
import { articles } from '@/content/articles'
import { partners } from '@/content/partners'

// Tells search engines which pages exist. Served at /sitemap.xml.
// Articles and partners are read from content/, so new ones are added
// automatically. Hidden articles and coming-soon partners are left out.
// Legacy pages (/my-world, /travel-planning) and /survey are left out on purpose.

const BASE = 'https://corktotable.co'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    '',
    '/wine-tourism',
    '/tasting-experiences',
    '/stories-and-trends',
    '/about',
    '/contact',
    '/plan',
    '/privacy',
  ].map((path) => ({ url: `${BASE}${path}` }))

  const articlePages = articles
    .filter((a) => !a.hidden)
    .map((a) => ({ url: `${BASE}/stories-and-trends/${a.slug}` }))

  const partnerPages = partners
    .filter((p) => !p.comingSoon)
    .map((p) => ({ url: `${BASE}/partners/${p.slug}` }))

  return [...pages, ...articlePages, ...partnerPages]
}
