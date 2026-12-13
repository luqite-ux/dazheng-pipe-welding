import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Building2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { loadPublicCatalog } from '@/lib/catalog'
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo/schema'
import { KPIS, PARTNERS, R2_URLS } from '@/lib/site-data-views'
import { PageHero, SectionHeading } from '@/components/site/section-heading'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'About Changshu Dazheng',
  description:
    'Founded April 2017 in Changshu, Jiangsu with 3,200 m2 plant, 30 staff, 8 engineers, 12 welders and Class D vessel fabrication.',
  alternates: { canonical: '/about' },
}

export default async function AboutPage() {
  const catalog = await loadPublicCatalog('en')
  const origin = `https://${catalog.tenant.domain || 'dazhengpiping.com'}`
  const bcSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${origin}/` },
    { name: 'About', url: `${origin}/about` },
  ])
  return (
    <div className="bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(bcSchema) }} />
      <PageHero
        eyebrow="Founded 2017 · Changshu, Suzhou"
        title={catalog.tenant.legalName}
        description="Dedicated specialist manufacturer of prefabricated piping spools, multi-port header manifolds, non-standard welded metal assemblies, Class D pressure vessels and process recovery skids."
      />

      <section className="border-b border-border bg-background py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Company Overview"
              title="Engineering Discipline & Practical Craftsmanship"
              description="Established in April 2017 with registered capital of RMB 2,000,000, Changshu Dazheng operates a 3,200 m² modern workshop employing 30 specialists — including 8 process/mechanical engineers and 12 experienced welders."
            />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Backed by PRC Special Equipment Production License (No. TS2232D94-2024) for Class D stationary medium and low pressure vessels alongside ISO 9001:2015 certification (Cert No. 33224Q30269R0S), our team fabricates electromechanical, chemical, environmental and clean-room piping equipment built reliably to drawing.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild className="rounded-full bg-primary text-primary-foreground">
                <Link href="/factory">
                  View Equipment &amp; Plant <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="rounded-full border-border bg-background text-primary hover:border-primary">
                <Link href="/quality">Verify Licenses</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-background">
              <Image
                src={R2_URLS['workshop-campus-exterior.webp'] || R2_URLS['workshop-img-4902.webp']}
                alt="Changshu Dazheng manufacturing campus and bay exterior"
                fill
                sizes="(min-width:1024px) 48vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl px-4 lg:px-8">
          <div className="grid divide-y divide-border overflow-hidden rounded-2xl border border-border bg-background md:grid-cols-4 md:divide-x md:divide-y-0">
            {KPIS.map((kpi) => (
              <div key={kpi.label} className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand">{kpi.label}</p>
                <p className="mt-2 text-2xl font-semibold text-primary">
                  {'to2' in kpi ? `${kpi.value}–${kpi.to2}${kpi.suffix}` : `${kpi.format === 'comma' ? kpi.value.toLocaleString('en-US') : String(kpi.value)}${'suffix' in kpi ? kpi.suffix : ''}`}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{kpi.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            eyebrow="Long-Term Cooperation"
            title="Industrial Enterprise Clients"
            description="Trusted by leading environmental, process resin, food sanitation and clean-room equipment manufacturers."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PARTNERS.map((p, idx) => (
              <div key={p.name} className="rounded-2xl border border-border bg-background p-6">
                <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-brand">
                  <Building2 className="size-3.5" /> 0{idx + 1}
                </p>
                <h3 className="mt-2 text-base font-semibold text-primary">{p.name}</h3>
                <p className="mt-2 text-xs text-muted-foreground">{p.scope}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
