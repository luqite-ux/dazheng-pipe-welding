import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Building2, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { loadPublicCatalog } from '@/lib/catalog'
import { getSiteContent } from '@/lib/site-content/site-content'
import { siteTypographyStyle } from '@/lib/site-content/typography'
import { buildFaqPageSchema, serializeJsonLd } from '@/lib/seo/schema'
import { CASES, EQUIPMENT, FAQ_GROUPS, KPIS, PARTNERS } from '@/lib/site-data-views'
import { HeroCarousel } from '@/components/site/hero-carousel'
import { PipeWeldingThreeStudio } from '@/components/site/pipe-welding-three-studio'
import { ProductCard } from '@/components/site/product-card'
import { CountUpMetric, MotionReveal } from '@/components/site/motion-reveal'
import { StickyProcessBays } from '@/components/site/sticky-process-bays'
import { CertGallery } from '@/components/site/cert-gallery'
import { FaqAccordion } from '@/components/site/faq-accordion'
import { SectionHeading } from '@/components/site/section-heading'

export const revalidate = 60

const FONT_MAP = { 'site-sans': 'var(--font-site-sans)' }

export default async function HomePage() {
  const [catalog, snapshot] = await Promise.all([loadPublicCatalog('en'), getSiteContent('en')])

  const homePage = snapshot?.pages.find((p) => p.path === '/')
  const heroMod = homePage?.modules.find((m) => m.key === 'hero')
  const overviewMod = homePage?.modules.find((m) => m.key === 'overview')

  const heroTitle = typeof heroMod?.values?.title === 'string' && heroMod.values.title ? heroMod.values.title : undefined
  const heroSubtitle =
    typeof heroMod?.values?.subtitle === 'string' && heroMod.values.subtitle ? heroMod.values.subtitle : undefined
  const subTitleStyle = siteTypographyStyle(overviewMod?.styles, 'heading', FONT_MAP)
  const bodyStyle = siteTypographyStyle(overviewMod?.styles, 'description', FONT_MAP)

  const faqSchema = buildFaqPageSchema(
    FAQ_GROUPS.flatMap((g) => g.items.map((i) => ({ question: i.q, answer: i.a }))),
  )

  return (
    <div
      data-hq-content-version={snapshot?.version}
      className="bg-background text-foreground"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
      />

      {/* Section 1: Adaptive Safe-Zone 3-Slide Hero Carousel + Quick Spec Finder */}
      <HeroCarousel
        products={catalog.products}
        overrideTitle={heroTitle}
        overrideSubtitle={heroSubtitle}
        titleStyle={siteTypographyStyle(heroMod?.styles, 'title', FONT_MAP)}
        subtitleStyle={siteTypographyStyle(heroMod?.styles, 'subtitle', FONT_MAP)}
      />

      {/* Section 2: Interactive Three.js Pipe Fitting Welding Engineering Studio */}
      <PipeWeldingThreeStudio />

      {/* Section 3: Categorized Welded Products (Live Supabase Catalog) */}
      <section id="products" className="border-b border-border bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Core Fabrication Portfolio"
              title={
                typeof overviewMod?.values?.heading === 'string' && overviewMod.values.heading
                  ? overviewMod.values.heading
                  : 'Pipe Fitting Welding & Custom Assemblies'
              }
              description={
                typeof overviewMod?.values?.description === 'string' && overviewMod.values.description
                  ? overviewMod.values.description
                  : 'Organized across piping manifolds, Class D pressure vessels and custom perforated copper/stainless components fabricated directly from your isometrics and CAD drawings.'
              }
              titleStyle={subTitleStyle}
              bodyStyle={bodyStyle}
            />
            <Button asChild variant="outline" className="shrink-0 rounded-full border-border bg-background text-primary hover:border-primary">
              <Link href="/products">
                Explore All {catalog.products.length} Series <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-12 space-y-14">
            {catalog.categories.map((category, idx) => {
              const categoryProducts = catalog.products.filter((p) => p.categorySlug === category.slug)
              return (
                <MotionReveal key={category.slug} delayMs={idx * 40}>
                  <div className="flex flex-col justify-between gap-2 border-b border-border pb-4 sm:flex-row sm:items-end">
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand">
                        0{idx + 1} · Category
                      </p>
                      <h3 className="mt-1 text-2xl font-semibold text-primary">{category.name}</h3>
                    </div>
                    <p className="max-w-md text-sm text-muted-foreground">{category.description}</p>
                  </div>
                  <div
                    className={
                      categoryProducts.length === 1
                        ? 'mt-6 grid max-w-md gap-6'
                        : categoryProducts.length === 2
                          ? 'mt-6 grid gap-6 md:grid-cols-2'
                          : categoryProducts.length === 3
                            ? 'mt-6 grid gap-6 md:grid-cols-3'
                            : 'mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4'
                    }
                  >
                    {categoryProducts.map((product) => (
                      <ProductCard key={product.slug} product={product} />
                    ))}
                  </div>
                </MotionReveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Verified Manufacturing Scale KPIs */}
      <section aria-label="Workshop capacity and scale metrics" className="border-b border-border bg-background py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid divide-y divide-border overflow-hidden rounded-2xl border border-border bg-background md:grid-cols-4 md:divide-x md:divide-y-0">
            {KPIS.map((kpi) => (
              <div key={kpi.label} className="p-6 lg:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">{kpi.label}</p>
                <p className="mt-3 text-3xl font-semibold tracking-tight text-primary lg:text-4xl">
                  <CountUpMetric
                    value={kpi.value}
                    from={kpi.from}
                    format={kpi.format}
                    suffix={'suffix' in kpi ? kpi.suffix : ''}
                    to2={'to2' in kpi ? kpi.to2 : undefined}
                  />
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{kpi.sub}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-background px-6 py-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Core Pipe Welding Line Assets</p>
            <div className="flex flex-wrap gap-3">
              {EQUIPMENT.map((eq) => (
                <span key={eq.code} className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs">
                  <span className="font-mono font-semibold text-brand">{eq.code}</span>
                  <span className="text-muted-foreground">{eq.role}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Sticky 4-Bay Pipe Welding Workflow Showcase */}
      <StickyProcessBays />

      {/* Section 6: All 4 Verified Engineering Project Cases (Distinct Real Case Photos) */}
      <section id="cases" className="border-b border-border bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Delivered Field Installations"
              title="Engineering Project Cases"
              description="Verified pipe welding manifolds, purge chambers, Class D reactor courses and modular chemical recovery skids fabricated for industrial plant owners."
            />
            <Button asChild variant="outline" className="shrink-0 rounded-full border-border bg-background text-primary hover:border-primary">
              <Link href="/cases">
                All Engineering Cases <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>

          <MotionReveal className="mt-10">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {CASES.map((item) => (
                <article
                  key={item.slug}
                  className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background"
                >
                  <div className="relative aspect-[4/3] w-full border-b border-border bg-background">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(min-width:1024px) 24vw, (min-width:768px) 48vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((t) => (
                        <span key={t} className="rounded-full border border-border px-2.5 py-0.5 text-[11px] font-medium text-brand">
                          {t}
                        </span>
                      ))}
                    </div>
                    <h3 className="mt-3 text-lg font-semibold text-primary text-balance">{item.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{item.scope}</p>
                    <p className="mt-4 border-t border-border pt-3 text-xs font-medium text-primary">
                      {item.location}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Section 7: Cooperative Industrial Partners */}
      <section className="border-b border-border bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            eyebrow="Industrial Track Record"
            title="Cooperative Equipment & Plant Partners"
            description="Long-term custom welding, ducting, process piping and skid fabrication supplied directly to specialized environmental, automation and chemical enterprises."
          />

          <MotionReveal className="mt-10">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {PARTNERS.map((partner, idx) => (
                <article
                  key={partner.name}
                  className="flex h-full flex-col justify-between rounded-2xl border border-border bg-background p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-brand">
                        <Building2 className="size-3.5" /> PARTNER 0{idx + 1}
                      </span>
                      <span className="text-[11px] font-medium text-muted-foreground">Verified Scope</span>
                    </div>
                    <h3 className="mt-3 text-lg font-semibold text-primary text-balance">{partner.name}</h3>
                  </div>
                  <p className="mt-4 border-t border-border pt-3 text-sm leading-relaxed text-muted-foreground">
                    <span className="font-medium text-foreground">Scope: </span>
                    {partner.scope}
                  </p>
                </article>
              ))}
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Section 8: Standalone Quality Certificates & Production Licenses */}
      <section id="quality" className="border-b border-border bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Verified Qualifications"
              title="Every Quality Certificate & Production License Presented Individually"
              description="ISO 9001:2015 bilingual quality certificates and PRC Class D Stationary Pressure Vessel production license presented separately for buyer compliance auditing."
            />
            <Button asChild variant="outline" className="shrink-0 rounded-full border-border bg-background text-primary hover:border-primary">
              <Link href="/quality">
                Full Document Gallery <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>

          <MotionReveal className="mt-10">
            <CertGallery compact excludeIds={['business-license']} />
          </MotionReveal>
        </div>
      </section>

      {/* Section 9: Grouped Procurement FAQ Accordion */}
      <section className="border-b border-border bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            eyebrow="Technical & Commercial FAQ"
            title="Procurement, MOQ & Pipe Welding Specifications"
            description="Key specifications verified by Changshu Dazheng engineering and commercial coordination team."
          />
          <MotionReveal className="mt-10">
            <FaqAccordion />
          </MotionReveal>
        </div>
      </section>

      {/* Section 10: Drawing RFQ & Plant Contact Split Banner */}
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <MotionReveal>
            <div className="grid gap-8 rounded-2xl border border-border bg-background p-8 lg:grid-cols-12 lg:p-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                  Engineering RFQ &amp; Drawing Submittal
                </p>
                <h2 className="mt-2 text-3xl font-semibold text-primary text-balance md:text-4xl">
                  Ready to Quote Your Pipe Spools, Manifolds or Class D Vessel?
                </h2>
                <p style={bodyStyle} className="hq-typography mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                  Send isometric piping drawings, STEP/DWG files or physical sample references. Minimum commercial order begins at USD $1,000, with samples in 7–15 days and standard fabrication in 15–30 days.
                </p>
                <ul className="mt-6 grid gap-2 text-sm text-foreground sm:grid-cols-2">
                  {[
                    'TD-G6024 3D Tube Laser Saddle Coping',
                    'GTH3030 Longitudinal & Girth Seam Welder',
                    '4DSB-10 Documented Hydrostatic Testing',
                    'Third-Party & Plant Inspection Supported',
                  ].map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <CheckCircle2 className="size-4 shrink-0 text-brand" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild className="rounded-full bg-primary px-7 py-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
                    <Link href="/contact#rfq">
                      Open Engineering RFQ Form <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="rounded-full border-border bg-background px-6 py-5 text-sm font-semibold text-primary hover:border-primary">
                    <Link href="/factory">Inspect 39+ Equipment Ledger</Link>
                  </Button>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-border bg-background p-6 lg:col-span-5">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand">
                    Changshu Manufacturing Facility
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-primary">{catalog.tenant.legalName}</h3>
                  <dl className="mt-5 space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 size-4 shrink-0 text-brand" />
                      <div>
                        <dt className="text-xs text-muted-foreground">Telephone / Engineering Desk</dt>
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
                        <dt className="text-xs text-muted-foreground">RFQ Email</dt>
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
                        <dt className="text-xs text-muted-foreground">Factory Address</dt>
                        <dd className="leading-relaxed text-foreground">{catalog.tenant.address}</dd>
                      </div>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>
    </div>
  )
}
