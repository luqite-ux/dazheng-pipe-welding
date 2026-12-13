import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { loadPublicCatalog } from '@/lib/catalog'
import { resolveCanonicalFormalHost } from '@/lib/seo/host-guard'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const hdrs = await headers()
  const reqHost = hdrs.get('x-forwarded-host') || hdrs.get('host') || 'dazheng-pipe-welding.vercel.app'
  const formal = resolveCanonicalFormalHost(process.env.FORMAL_DOMAIN || null)
  const origin = `https://${formal || reqHost}`

  const staticPaths = ['/', '/products', '/cases', '/factory', '/quality', '/about', '/news', '/contact']
  const entries: MetadataRoute.Sitemap = staticPaths.map((p) => ({
    url: `${origin}${p}`,
    changeFrequency: p === '/' ? 'weekly' : 'monthly',
    priority: p === '/' ? 1 : p === '/products' ? 0.9 : 0.8,
  }))

  try {
    const catalog = await loadPublicCatalog('en')
    for (const p of catalog.products) {
      entries.push({
        url: `${origin}/products/${p.slug}`,
        changeFrequency: 'monthly',
        priority: 0.85,
      })
    }
    for (const a of catalog.articles) {
      entries.push({
        url: `${origin}/news/${a.slug}`,
        changeFrequency: 'weekly',
        priority: 0.75,
      })
    }
  } catch {
    // Allow static base sitemap if called in isolated build without runtime credentials
  }

  return entries
}
