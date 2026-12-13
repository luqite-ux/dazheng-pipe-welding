import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo/schema'
import { resolveCanonicalFormalHost } from '@/lib/seo/host-guard'
import { BAYS, KPIS, WORKSHOP_EQUIPMENT } from '@/lib/site-data-views'
import { PageHero, SectionHeading } from '@/components/site/section-heading'
import { CountUpMetric } from '@/components/site/motion-reveal'
import { FactoryBayGallery } from '@/components/site/factory-bay-gallery'

export const metadata: Metadata = {
  title: 'Manufacturing & Equipment Ledger',
  description:
    'Explore Changshu Dazheng 3,200 m2 plant with TD-G6024 tube laser cutting, GTH3030 seam welder, welding robots and 4DSB-10 pump.',
  alternates: { canonical: '/factory' },
}

export default function FactoryPage() {
  const origin = `https://${resolveCanonicalFormalHost(process.env.FORMAL_DOMAIN || null) || 'dazhengpiping.com'}`
  const bcSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${origin}/` },
    { name: 'Manufacturing', url: `${origin}/factory` },
  ])
  return (
    <div className="bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(bcSchema) }} />
      <PageHero
        eyebrow="Changshu Manufacturing Plant"
        title="Pipe Welding Bays & Workshop Machinery Ledger"
        description="Built across 3,200 m² in Bixi Street, Changshu with 8 engineers, 12 certified welders and 20–50 tonnes monthly output capacity."
      />

      <section className="border-b border-border bg-background py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid divide-y divide-border overflow-hidden rounded-2xl border border-border bg-background md:grid-cols-4 md:divide-x md:divide-y-0">
            {KPIS.map((kpi) => (
              <div key={kpi.label} className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand">{kpi.label}</p>
                <p className="mt-2 text-3xl font-semibold text-primary">
                  <CountUpMetric
                    value={kpi.value}
                    from={kpi.from}
                    format={kpi.format}
                    suffix={'suffix' in kpi ? kpi.suffix : ''}
                    to2={'to2' in kpi ? kpi.to2 : undefined}
                  />
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{kpi.sub}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {BAYS.map((bay, idx) => (
              <article key={bay.title} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-background">
                <div className="relative aspect-[4/3] w-full border-b border-border bg-background">
                  <Image src={bay.image} alt={bay.title} fill sizes="(min-width:1024px) 24vw, 50vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <p className="font-mono text-xs font-semibold text-brand">0{idx + 1} · {bay.equipment}</p>
                  <h2 className="mt-1.5 text-base font-semibold text-primary">{bay.title}</h2>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{bay.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            eyebrow="Workshop Photo Documentation"
            title="Live Production Bay Tour Across Cutting, Forming, Welding & Campus"
            description="Complete visual documentation of Changshu Dazheng floor operations, equipment stations and dispatch bays."
          />
          <div className="mt-8">
            <FactoryBayGallery />
          </div>
        </div>
      </section>

      <section className="bg-background py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Active Workshop Equipment Ledger (Form RD-SN-09)"
              title="In-Service Cutting, Rolling, Welding & Hydrotest Machinery"
              description="Verified production equipment currently commissioned in Changshu workshop bays (excluding decommissioned 2026 legacy tools)."
            />
            <Button asChild className="shrink-0 rounded-full bg-primary text-primary-foreground">
              <Link href="/contact#rfq">
                Book Plant Audit <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-background">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-3.5 font-semibold">Asset</th>
                  <th className="px-4 py-3.5 font-semibold">Process Stage</th>
                  <th className="px-4 py-3.5 font-semibold">Equipment Name</th>
                  <th className="px-4 py-3.5 font-semibold">Model Specification</th>
                  <th className="px-4 py-3.5 font-semibold">Qty</th>
                  <th className="px-4 py-3.5 font-semibold">Manufacturer / Line</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {WORKSHOP_EQUIPMENT.map((row) => (
                  <tr key={row.assetCode}>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-muted-foreground">{row.assetCode}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-xs font-medium text-primary">{row.stage}</td>
                    <td className="px-4 py-3 font-medium text-foreground">{row.name}</td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs font-semibold text-brand">{row.model}</td>
                    <td className="px-4 py-3 font-mono text-xs text-foreground">{row.qty}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{row.manufacturer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  )
}
