import 'server-only'
import { cache } from 'react'

export interface LocalizedTextMap {
  [locale: string]: unknown
}

export interface ProductSpecItem {
  label: string
  value: string
}

export interface StoreCategory {
  id: string
  slug: string
  name: string
  description: string
  sortOrder: number
}

export interface StoreProduct {
  id: string
  slug: string
  sku: string
  name: string
  categorySlug: string
  categoryName: string
  image: string
  galleryImages: string[]
  summary: string
  overview: string
  materials: string[]
  badges: string[]
  specs: [string, string][]
  features: string[]
  applications: string[]
  advantages: string[]
  processes: string[]
  equipment: string[]
  seoTitle?: string
  seoDescription?: string
}

export interface StoreArticle {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  featuredImage: string | null
  publishedAt: string | null
  seoTitle?: string
  seoDescription?: string
}

export interface StoreTenantProfile {
  tenantId: string
  legalName: string
  brandShort: string
  domain: string | null
  phone: string
  phoneHref: string
  email: string
  address: string
  addressShort: string
  logoUrl: string
  faviconUrl: string
  defaultLanguage: string
  supportedLanguages: string[]
  siteTitle: string
  siteTagline: string
  siteDescription: string
  seoTitle: string
  seoDescription: string
  seoKeywords: string
  ga4Id: string | null
  gtmId: string | null
}

export interface PublicCatalogData {
  tenant: StoreTenantProfile
  categories: StoreCategory[]
  products: StoreProduct[]
  articles: StoreArticle[]
}

function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim().replace(/\/$/, '')
  const key = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY)?.trim()
  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID?.trim()
  if (!url || !key || !tenantId) {
    throw new Error('Missing Supabase public catalog environment configuration')
  }
  return { url, key, tenantId }
}

async function restQuery<T>(path: string, revalidateSeconds = 60): Promise<T> {
  const { url, key } = getSupabaseEnv()
  const res = await fetch(`${url}/rest/v1/${path}`, {
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      Accept: 'application/json',
    },
    next: { revalidate: revalidateSeconds },
  })
  if (!res.ok) {
    throw new Error(`Supabase catalog read failed (${res.status}) on ${path}`)
  }
  return (await res.json()) as T
}

export function pickI18nString(
  map: unknown,
  locale: string,
  defaultLocale = 'en',
  fallback = '',
): string {
  if (map && typeof map === 'object' && !Array.isArray(map)) {
    const rec = map as Record<string, unknown>
    for (const candidate of [locale, defaultLocale, ...Object.keys(rec)]) {
      const val = rec[candidate]
      if (typeof val === 'string' && val.trim()) return val.trim()
    }
  }
  return fallback
}

export function pickI18nList(
  map: unknown,
  locale: string,
  defaultLocale = 'en',
  fallback: string[] = [],
): string[] {
  if (map && typeof map === 'object' && !Array.isArray(map)) {
    const rec = map as Record<string, unknown>
    for (const candidate of [locale, defaultLocale, ...Object.keys(rec)]) {
      const val = rec[candidate]
      if (Array.isArray(val) && val.length > 0) {
        return val.map((x) => String(x ?? '').trim()).filter(Boolean)
      }
    }
  }
  return fallback
}

function normalizeSpecs(raw: unknown): [string, string][] {
  if (!Array.isArray(raw)) return []
  return raw
    .map((entry): [string, string] | null => {
      if (Array.isArray(entry) && entry.length >= 2) {
        return [String(entry[0] ?? '').trim(), String(entry[1] ?? '').trim()]
      }
      if (entry && typeof entry === 'object') {
        const obj = entry as Record<string, unknown>
        const k = String(obj.label ?? obj.name ?? obj.key ?? '').trim()
        const v = String(obj.value ?? obj.val ?? '').trim()
        if (k && v) return [k, v]
      }
      return null
    })
    .filter((pair): pair is [string, string] => Boolean(pair && pair[0] && pair[1]))
}

export const loadPublicCatalog = cache(async (locale = 'en', revalidateSeconds = 60): Promise<PublicCatalogData> => {
  const { tenantId } = getSupabaseEnv()
  const encodedTenant = encodeURIComponent(tenantId)

  const [tenantRows, categoryRows, productRows, articleRows] = await Promise.all([
    restQuery<Array<Record<string, unknown>>>(
      `tenants?id=eq.${encodedTenant}&select=id,domain,display_name,logo_url,favicon_url,default_language,supported_languages,contact_phone,contact_email,public_contact_email,contact_address_short,contact_address_i18n,site_title_i18n,site_tagline_i18n,site_description_i18n,seo_title_i18n,seo_description_i18n,seo_keywords_i18n,google_analytics_id,google_tag_manager_id`,
      revalidateSeconds,
    ),
    restQuery<Array<Record<string, unknown>>>(
      `product_categories?tenant_id=eq.${encodedTenant}&is_active=eq.true&select=id,slug,name,name_en,name_i18n,description,description_en,description_i18n,sort_order&order=sort_order.asc`,
      revalidateSeconds,
    ),
    restQuery<Array<Record<string, unknown>>>(
      `products?tenant_id=eq.${encodedTenant}&is_active=eq.true&select=id,slug,model,name,name_en,name_i18n,description,description_en,description_i18n,overview,overview_en,overview_i18n,features,features_i18n,applications,applications_i18n,advantages,advantages_i18n,specs,category,category_slug,image_url,extra_data,sort_order&order=sort_order.asc`,
      revalidateSeconds,
    ),
    restQuery<Array<Record<string, unknown>>>(
      `articles?tenant_id=eq.${encodedTenant}&is_published=eq.true&archived_at=is.null&select=id,slug,title,title_en,title_i18n,excerpt,excerpt_en,excerpt_i18n,content,content_en,content_i18n,featured_image,seo_title,seo_description,published_at,sort_order&order=sort_order.asc,published_at.desc.nullslast,id.asc`,
      revalidateSeconds,
    ),
  ])

  const t = tenantRows[0]
  if (!t) {
    throw new Error(`Tenant record not found in Supabase: ${tenantId}`)
  }

  const defaultLang = String(t.default_language || 'en')
  const phone = String(t.contact_phone || '+86 133-0157-0910')
  const email = String(t.public_contact_email || t.contact_email || 'info@dazhengpiping.com')

  const tenant: StoreTenantProfile = {
    tenantId,
    legalName: 'Changshu Dazheng Electromechanical Equipment Co., Ltd',
    brandShort: 'DAZHENGJIDIAN',
    domain: typeof t.domain === 'string' && t.domain ? t.domain : null,
    phone,
    phoneHref: `tel:${phone.replace(/[^+\d]/g, '')}`,
    email,
    address: pickI18nString(
      t.contact_address_i18n,
      locale,
      defaultLang,
      'Building 5, No. 3 Wangwan North Road, Bixi Street, Changshu, Suzhou City, Jiangsu Province, China',
    ),
    addressShort: String(t.contact_address_short || 'Changshu, Suzhou, Jiangsu, China'),
    logoUrl: String(t.logo_url || '/images/logo-dazheng-en.png'),
    faviconUrl: String(t.favicon_url || '/icon.png'),
    defaultLanguage: defaultLang,
    supportedLanguages: Array.isArray(t.supported_languages)
      ? t.supported_languages.map((x) => String(x))
      : ['en'],
    siteTitle: pickI18nString(
      t.site_title_i18n,
      locale,
      defaultLang,
      'DAZHENGJIDIAN | Pipe Fitting Welding & Prefabricated Piping Spools',
    ),
    siteTagline: pickI18nString(
      t.site_tagline_i18n,
      locale,
      defaultLang,
      'Precision Pipe Fitting Welding, Header Manifolds & Class D Pressure Vessels',
    ),
    siteDescription: pickI18nString(
      t.site_description_i18n,
      locale,
      defaultLang,
      'Changshu Dazheng Electromechanical Equipment Co., Ltd fabricates prefabricated piping spools, multi-branch header manifolds, valve groups, Class D pressure vessels and modular process skids.',
    ),
    seoTitle: pickI18nString(
      t.seo_title_i18n,
      locale,
      defaultLang,
      'DAZHENGJIDIAN | Pipe Fitting Welding & Prefabricated Spools',
    ),
    seoDescription: pickI18nString(
      t.seo_description_i18n,
      locale,
      defaultLang,
      'Custom pipe fitting welding, header manifolds, Class D pressure vessels and process skids fabricated by Changshu Dazheng in Jiangsu, China.',
    ),
    seoKeywords: pickI18nString(
      t.seo_keywords_i18n,
      locale,
      defaultLang,
      'pipe fitting welding, prefabricated piping spools, header manifold, Class D pressure vessel, process skid',
    ),
    ga4Id: typeof t.google_analytics_id === 'string' && t.google_analytics_id ? t.google_analytics_id : null,
    gtmId: typeof t.google_tag_manager_id === 'string' && t.google_tag_manager_id ? t.google_tag_manager_id : null,
  }

  const categories: StoreCategory[] = categoryRows.map((c) => ({
    id: String(c.id),
    slug: String(c.slug),
    name: pickI18nString(c.name_i18n, locale, defaultLang, String(c.name_en || c.name || '')),
    description: pickI18nString(
      c.description_i18n,
      locale,
      defaultLang,
      String(c.description_en || c.description || ''),
    ),
    sortOrder: Number(c.sort_order ?? 0),
  }))

  const catNameBySlug = new Map(categories.map((c) => [c.slug, c.name]))

  const products: StoreProduct[] = productRows.map((p) => {
    const extra = p.extra_data && typeof p.extra_data === 'object' ? (p.extra_data as Record<string, unknown>) : {}
    const catSlug = String(p.category_slug || 'pipe-fitting')
    const seoTitle = pickI18nString(extra.seo_title_i18n, locale, defaultLang, '')
    const seoDesc = pickI18nString(extra.seo_description_i18n, locale, defaultLang, '')
    const primaryImage = String(p.image_url || '/images/product-header-manifold.jpg')
    const rawGallery = Array.isArray(extra.gallery_images)
      ? extra.gallery_images.map((x) => String(x ?? '').trim()).filter(Boolean)
      : []
    const galleryImages = Array.from(new Set([primaryImage, ...rawGallery]))

    return {
      id: String(p.id),
      slug: String(p.slug),
      sku: String(p.model || p.slug).toUpperCase(),
      name: pickI18nString(p.name_i18n, locale, defaultLang, String(p.name_en || p.name || '')),
      categorySlug: catSlug,
      categoryName: catNameBySlug.get(catSlug) || String(p.category || ''),
      image: primaryImage,
      galleryImages,
      summary: pickI18nString(p.description_i18n, locale, defaultLang, String(p.description_en || p.description || '')),
      overview: pickI18nString(p.overview_i18n, locale, defaultLang, String(p.overview_en || p.overview || '')),
      materials: Array.isArray(extra.materials) ? extra.materials.map(String) : ['SUS 304', 'SUS 316L', 'Carbon Steel'],
      badges: Array.isArray(extra.badges) ? extra.badges.map(String) : [],
      specs: normalizeSpecs(p.specs),
      features: pickI18nList(p.features_i18n, locale, defaultLang, Array.isArray(p.features) ? p.features.map(String) : []),
      applications: pickI18nList(p.applications_i18n, locale, defaultLang, Array.isArray(p.applications) ? p.applications.map(String) : []),
      advantages: pickI18nList(p.advantages_i18n, locale, defaultLang, Array.isArray(p.advantages) ? p.advantages.map(String) : []),
      processes: Array.isArray(extra.processes) ? extra.processes.map(String) : [],
      equipment: Array.isArray(extra.equipment) ? extra.equipment.map(String) : [],
      seoTitle: seoTitle || undefined,
      seoDescription: seoDesc || undefined,
    }
  })

  const articles: StoreArticle[] = articleRows.map((a) => ({
    id: String(a.id),
    slug: String(a.slug),
    title: pickI18nString(a.title_i18n, locale, defaultLang, String(a.title_en || a.title || '')),
    excerpt: pickI18nString(a.excerpt_i18n, locale, defaultLang, String(a.excerpt_en || a.excerpt || '')),
    content: pickI18nString(a.content_i18n, locale, defaultLang, String(a.content_en || a.content || '')),
    featuredImage: typeof a.featured_image === 'string' && a.featured_image ? a.featured_image : null,
    publishedAt: typeof a.published_at === 'string' ? a.published_at : null,
    seoTitle: typeof a.seo_title === 'string' && a.seo_title ? a.seo_title : undefined,
    seoDescription: typeof a.seo_description === 'string' && a.seo_description ? a.seo_description : undefined,
  }))

  return { tenant, categories, products, articles }
})
