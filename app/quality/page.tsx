import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo/schema'
import { resolveCanonicalFormalHost } from '@/lib/seo/host-guard'
import { PageHero, SectionHeading } from '@/components/site/section-heading'
import { CertGallery } from '@/components/site/cert-gallery'

export const metadata: Metadata = {
  title: 'Quality Control & Individual Certifications',
  description:
    'Inspect every Changshu Dazheng qualification individually: ISO 9001:2015 EN/CN certificates, Class D License TS2232D94-2024 and USCC License.',
  alternates: { canonical: '/quality' },
}

export default function QualityPage() {
  const origin = `https://${resolveCanonicalFormalHost(process.env.FORMAL_DOMAIN || null) || 'dazhengpiping.com'}`
  const bcSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${origin}/` },
    { name: 'Quality & Certs', url: `${origin}/quality` },
  ])
  return (
    <div className="bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(bcSchema) }} />
      <PageHero
        eyebrow="Compliance & Audit Documentation"
        title="Quality Management & Individual Certificates"
        description="Every quality certification and statutory manufacturing permit is presented separately with full verification codes and click-to-enlarge scan review."
      />

      <section className="border-b border-border bg-background py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <CertGallery />
        </div>
      </section>

      <section className="bg-background py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Pre-Shipment Inspection Flow"
              title="Dimensional, Weld Seam & Hydrostatic Verification"
              description="Every vessel, piping manifold and custom fabricated duct leaves our Changshu shop with traceable QC steps prior to export crating."
            />
          </div>
          <div className="rounded-2xl border border-border bg-background p-6 lg:col-span-6">
            <ul className="space-y-4 text-sm text-foreground">
              {[
                'Raw Material Verification: SUS 304/316L, carbon steel and copper mill test certificates checked at receiving.',
                'Pre-Weld Fit-Up Check: TD-G6024 laser-coped saddle gaps and GMMA-60S bevel geometry verified prior to TIG or automated welding.',
                'Motorized Hydrotest: Class D vessels and pressurized headers tested using our 4DSB-10 hydrostatic pressure test pump.',
                'Witness & Third-Party Audits: Customer QA representatives and appointed inspectors welcomed onsite prior to dispatch.',
              ].map((step) => (
                <li key={step} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" />
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-border pt-5">
              <Button asChild className="rounded-full bg-primary text-primary-foreground">
                <Link href="/contact#rfq">
                  Request QA Package &amp; Quote <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
