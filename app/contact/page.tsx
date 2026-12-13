import type { Metadata } from 'next'
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import { loadPublicCatalog } from '@/lib/catalog'
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo/schema'
import { PageHero } from '@/components/site/section-heading'
import { RfqForm } from '@/components/site/rfq-form'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Contact & Engineering RFQ Submission',
  description:
    'Submit pipe fitting welding, header manifold, prefabricated spool and Class D vessel specifications to Changshu Dazheng.',
  alternates: { canonical: '/contact' },
}

export default async function ContactPage() {
  const catalog = await loadPublicCatalog('en')
  const origin = `https://${catalog.tenant.domain || 'dazhengpiping.com'}`
  const bcSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${origin}/` },
    { name: 'Contact', url: `${origin}/contact` },
  ])
  return (
    <div className="bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(bcSchema) }} />
      <PageHero
        eyebrow="Engineering Desk & RFQ"
        title="Submit Drawings & Pipe Welding Inquiries"
        description="Minimum order starts at USD $1,000, samples ship in 7–15 days, and standard production schedules run 15–30 days."
      />

      <section id="rfq" className="bg-background py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-12 lg:px-8">
          <div className="rounded-2xl border border-border bg-background p-6 lg:col-span-7 lg:p-8">
            <h2 className="text-xl font-semibold text-primary">Request for Quotation (RFQ)</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Any assemblies added to your RFQ Basket are automatically included below.
            </p>
            <div className="mt-6">
              <RfqForm formScope="contact-main-rfq" />
            </div>
          </div>

          <aside className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-2xl border border-border bg-background p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand">Direct Plant Contact</p>
              <h3 className="mt-2 text-lg font-semibold text-primary">{catalog.tenant.legalName}</h3>
              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 size-4 shrink-0 text-brand" />
                  <div>
                    <dt className="text-xs text-muted-foreground">Telephone / Commercial Desk</dt>
                    <dd className="font-medium text-foreground">
                      <a href={catalog.tenant.phoneHref} className="hover:text-brand hover:underline">
                        {catalog.tenant.phone}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 size-4 shrink-0 text-brand" />
                  <div>
                    <dt className="text-xs text-muted-foreground">Engineering &amp; Sales Email</dt>
                    <dd className="font-medium text-foreground">
                      <a href={`mailto:${catalog.tenant.email}`} className="hover:text-brand hover:underline">
                        {catalog.tenant.email}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand" />
                  <div>
                    <dt className="text-xs text-muted-foreground">Manufacturing Address</dt>
                    <dd className="leading-relaxed text-foreground">{catalog.tenant.address}</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border border-border bg-background p-6">
              <p className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-brand">
                <ShieldCheck className="size-4" /> Fabrication Benchmarks
              </p>
              <dl className="mt-4 space-y-2.5 divide-y divide-border text-xs">
                <div className="flex justify-between pt-2">
                  <dt className="text-muted-foreground">Minimum Order Value</dt>
                  <dd className="font-semibold text-foreground">USD $1,000</dd>
                </div>
                <div className="flex justify-between pt-2">
                  <dt className="text-muted-foreground">Sample Turnaround</dt>
                  <dd className="font-semibold text-foreground">7–15 Days (Chargeable)</dd>
                </div>
                <div className="flex justify-between pt-2">
                  <dt className="text-muted-foreground">Production Schedule</dt>
                  <dd className="font-semibold text-foreground">15–30 Days</dd>
                </div>
                <div className="flex justify-between pt-2">
                  <dt className="text-muted-foreground">Monthly Plant Output</dt>
                  <dd className="font-semibold text-foreground">20–50 Tonnes / Month</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}
