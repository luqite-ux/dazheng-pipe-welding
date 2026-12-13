import 'server-only'
import { cache } from 'react'
import { cookies, draftMode } from 'next/headers'
import { loadSiteSnapshot, type AdapterConfig } from './transport'

export const PREVIEW_COOKIE = '__Host-hq-site-preview'

export function adapterConfig(): AdapterConfig {
  const adminUrl = process.env.NEXT_PUBLIC_ADMIN_URL?.trim() || 'https://admin.globle-trade.com'
  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID?.trim()
  const domain = process.env.SITE_CONTENT_DOMAIN?.trim() || 'dazheng-pipe-welding.vercel.app'
  const integrationKey = process.env.SITE_CONTENT_INTEGRATION_KEY?.trim()
  if (!tenantId || !integrationKey) throw new Error('Site content adapter is not configured')
  return { adminUrl, tenantId, domain, integrationKey }
}

export function isSiteContentConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_TENANT_ID?.trim() && process.env.SITE_CONTENT_INTEGRATION_KEY?.trim())
}

export const getSiteContent = cache(async (locale: string) => {
  if (!isSiteContentConfigured()) return null
  let session: string | null = null
  try {
    const draft = await draftMode()
    if (draft.isEnabled) {
      session = (await cookies()).get(PREVIEW_COOKIE)?.value ?? null
    }
  } catch {
    session = null
  }
  try {
    return await loadSiteSnapshot(adapterConfig(), locale, session)
  } catch (err) {
    if (session) throw err
    return null
  }
})

export async function siteContentMetadata(path: string, locale: string) {
  let snapshot = null
  let preview = false
  try {
    preview = (await draftMode()).isEnabled
    snapshot = await getSiteContent(locale)
  } catch {
    snapshot = null
  }
  const page = snapshot?.pages.find((p) => p.path === path)
  const seo = page?.modules.find((m) => m.type === 'seo')?.values
  return {
    ...(typeof seo?.title === 'string' && seo.title ? { title: seo.title } : {}),
    ...(typeof seo?.description === 'string' && seo.description ? { description: seo.description } : {}),
    ...(preview ? { robots: { index: false, follow: false } } : {}),
  }
}
