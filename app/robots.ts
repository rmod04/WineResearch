import type { MetadataRoute } from 'next'

// Tells search engines what they may read, and where the sitemap is.
// Served at /robots.txt.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/survey'] },
    sitemap: 'https://corktotable.co/sitemap.xml',
  }
}
