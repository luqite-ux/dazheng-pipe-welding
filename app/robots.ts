import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { buildHostRobotsRules } from '@/lib/seo/host-guard'

export const dynamic = 'force-dynamic'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const hdrs = await headers()
  const requestHost = hdrs.get('x-forwarded-host') || hdrs.get('host') || null
  const formalHost = process.env.FORMAL_DOMAIN?.trim() || null
  return buildHostRobotsRules({
    requestHost,
    canonicalHost: formalHost,
  })
}
