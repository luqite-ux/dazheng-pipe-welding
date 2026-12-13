import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { draftMode } from 'next/headers'
import { Figtree, Geist_Mono } from 'next/font/google'
import { RfqProvider } from '@/lib/rfq'
import { loadPublicCatalog } from '@/lib/catalog'
import { getSiteContent } from '@/lib/site-content/site-content'
import { siteTypographyStyle } from '@/lib/site-content/typography'
import { buildHostAwareRobotsMetadata, clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo/host-guard'
import { buildOrganizationAndWebsiteSchema, serializeJsonLd } from '@/lib/seo/schema'
import { R2_URLS } from '@/lib/site-data-views'
import { SiteHeader } from '@/components/site/header'
import { SiteFooter } from '@/components/site/footer'
import { AnalyticsListener } from '@/components/site/analytics-listener'
import './globals.css'

const _figtree = Figtree({ subsets: ['latin'], variable: '--font-site-sans' })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

const FONT_MAP = { 'site-sans': 'var(--font-site-sans)' }

export async function generateMetadata(): Promise<Metadata> {
  const formalHost = resolveCanonicalFormalHost(process.env.FORMAL_DOMAIN || null)
  const runtimeHost = formalHost || process.env.NEXT_PUBLIC_SITE_URL || 'https://dazhengpiping.com'
  const origin = runtimeHost.startsWith('http') ? runtimeHost : `https://${runtimeHost}`
  const requestHost = new URL(origin).hostname
  const ogImageUrl = R2_URLS['banner-1.jpg'] || `${origin}/images/banner-1.jpg`

  let title = 'DAZHENGJIDIAN | Pipe Fitting Welding & Prefabricated Spools'
  let description =
    'Custom pipe fitting welding, multi-branch header manifolds, Class D pressure vessels and process skids from Changshu Dazheng.'
  let keywords = 'pipe fitting welding, prefabricated piping spools, header manifold, Class D pressure vessel'

  try {
    const { tenant } = await loadPublicCatalog('en')
    title = clampSeoText(tenant.seoTitle || tenant.siteTitle, 65)
    description = clampSeoText(tenant.seoDescription || tenant.siteDescription, 155)
    keywords = tenant.seoKeywords || keywords
  } catch {
    // Fallback metadata for pre-env build passes only
  }

  return {
    metadataBase: new URL(origin),
    alternates: {
      canonical: '/',
    },
    title: {
      default: title,
      template: '%s | DAZHENGJIDIAN',
    },
    description,
    keywords: keywords.split(',').map((k) => k.trim()).filter(Boolean),
    robots: buildHostAwareRobotsMetadata({ requestHost, canonicalHost: formalHost }),
    openGraph: {
      type: 'website',
      url: origin,
      siteName: 'DAZHENGJIDIAN',
      title,
      description,
      images: [{ url: ogImageUrl, width: 1600, height: 900, alt: 'Changshu Dazheng Pipe Fitting Welding' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/icon.png', type: 'image/png', sizes: '512x512' },
      ],
      apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
    },
  }
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const catalog = await loadPublicCatalog('en')
  let previewEnabled = false
  let navItems: { label: string; href: string }[] | undefined
  let navTypographyStyle

  try {
    previewEnabled = (await draftMode()).isEnabled
  } catch {
    previewEnabled = false
  }

  try {
    const snapshot = await getSiteContent('en')
    const home = snapshot?.pages.find((p) => p.path === '/')
    const navMod = home?.modules.find((m) => m.key === 'navigation')
    if (Array.isArray(navMod?.values?.items)) {
      navItems = (navMod.values.items as Array<Record<string, unknown>>)
        .map((r) => ({
          label: typeof r.label === 'string' ? r.label : '',
          href: typeof r.href === 'string' ? r.href : '/',
        }))
        .filter((x) => x.label && x.href)
    }
    const navStyleKey =
      Object.keys(navMod?.styles ?? {}).find((k) => /^items\.[^.]+\.label$/.test(k)) || 'items.label'
    navTypographyStyle = siteTypographyStyle(navMod?.styles, navStyleKey, FONT_MAP)
  } catch {
    // Unadopted draft fallback safe
  }

  const adminUrl = (process.env.NEXT_PUBLIC_ADMIN_URL || 'https://admin.globle-trade.com').trim().replace(/\/$/, '')
  const formalHost = resolveCanonicalFormalHost(process.env.FORMAL_DOMAIN || null)
  const siteOrigin = `https://${formalHost || catalog.tenant.domain || 'dazhengpiping.com'}`

  const orgWebsiteLd = buildOrganizationAndWebsiteSchema({
    siteUrl: siteOrigin,
    legalName: catalog.tenant.legalName,
    brandName: catalog.tenant.brandShort,
    logoUrl: catalog.tenant.logoUrl,
    email: catalog.tenant.email,
    telephone: catalog.tenant.phone,
    address: {
      streetAddress: 'Building 5, No. 3 Wangwan North Road, Bixi Street',
      addressLocality: 'Changshu',
      addressRegion: 'Jiangsu',
      addressCountry: 'CN',
    },
  })

  return (
    <html lang="en" suppressHydrationWarning className={`${_figtree.variable} bg-background`}>
      <body className="bg-background font-sans text-foreground antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.dataset.motionReady='true';",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgWebsiteLd) }}
        />
        {previewEnabled && (
          <div className="border-b border-brand bg-primary px-4 py-2 text-xs text-primary-foreground">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
              <span>Previewing unpublished Huanqiu CMS draft (indexing disabled)</span>
              <form action="/api/site-content/exit-preview" method="post">
                <button
                  type="submit"
                  className="rounded-full bg-white px-3 py-1 font-semibold text-primary hover:bg-white/90"
                >
                  Exit Preview
                </button>
              </form>
            </div>
          </div>
        )}
        <RfqProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
          >
            Skip to content
          </a>
          <SiteHeader
            tenant={catalog.tenant}
            categories={catalog.categories}
            products={catalog.products}
            navItems={navItems}
            navTypographyStyle={navTypographyStyle}
          />
          <main id="main" className="bg-background">
            {children}
          </main>
          <SiteFooter tenant={catalog.tenant} categories={catalog.categories} />
        </RfqProvider>
        {!previewEnabled && (
          <>
            <AnalyticsListener />
            <Script
              src={`${adminUrl}/api/public/analytics.js?tenantId=${encodeURIComponent(catalog.tenant.tenantId)}`}
              strategy="afterInteractive"
            />
          </>
        )}
      </body>
    </html>
  )
}
