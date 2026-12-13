import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Building2, CheckCircle2, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo/schema'
import { resolveCanonicalFormalHost } from '@/lib/seo/host-guard'
import { CASES, PARTNERS } from '@/lib/site-data-views'
import { PageHero, SectionHeading } from '@/components/site/section-heading'

export const metadata: Metadata = {
  title: 'Engineering Cases & Cooperative Partners',
  description:
    'Delivered piping skid, clean-room purge chamber, reactor vessel and air duct projects plus 6 cooperative industrial equipment partners.',
  alternates: { canonical: '/cases' },
}

export default function CasesPage() {
  const origin = `https://${resolveCanonicalFormalHost(process.env.FORMAL_DOMAIN || null) || 'dazhengpiping.com'}`
  const bcSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${origin}/` },
    { name: 'Cases', url: `${origin}/cases` },
  ])
  return (
    <div className="bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(bcSchema) }} />
      <PageHero
        eyebrow="Field & Plant Installations"
        title="Verified Engineering Project Cases & Cooperative Partners"
        description="Explore completed piping recovery skids, clean-room manifold assemblies, reactor shells and duct systems alongside the 6 equipment and chemical enterprises we supply."
      />

      <section className="border-b border-border bg-background py-14 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 lg:px-8">
          {CASES.map((item, idx) => (
            <article
              key={item.slug}
              className="grid overflow-hidden rounded-2xl border border-border bg-background lg:grid-cols-12"
            >
              <div className="flex flex-col border-b border-border bg-background lg:col-span-5 lg:border-b-0 lg:border-r">
                <div className="relative min-h-[260px] flex-1 bg-background">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width:1024px) 42vw, 100vw"
                    className="object-cover"
                  />
                </div>
                {item.gallery.length > 1 && (
                  <div className="grid grid-cols-4 gap-2 border-t border-border p-3 bg-background">
                    {item.gallery.map((gUrl, gIdx) => (
                      <div key={gUrl} className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border bg-background">
                        <Image
                          src={gUrl}
                          alt={`${item.title} photo ${gIdx + 1}`}
                          fill
                          sizes="120px"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-between p-6 lg:col-span-7 lg:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand">
                      Case 0{idx + 1} · {item.client}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="size-3.5 text-brand" /> {item.location}
                    </span>
                  </div>
                  <h2 className="mt-2 text-2xl font-semibold text-primary">{item.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.scope}</p>

                  <ul className="mt-5 grid gap-2 border-t border-border pt-4 text-sm sm:grid-cols-2">
                    {item.deliverables.map((del) => (
                      <li key={del} className="flex items-start gap-2 text-foreground">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Button asChild size="sm" variant="outline" className="rounded-full border-border bg-background text-primary hover:border-primary">
                    <Link href="/contact#rfq">
                      Quote Similar Assembly <ArrowRight className="size-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-background py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            eyebrow="Enterprise Cooperations"
            title="Cooperative Industrial Manufacturers"
            description="Six documented industrial automation, environmental engineering and chemical plant partners served by Changshu Dazheng."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PARTNERS.map((partner, idx) => (
              <article
                key={partner.name}
                className="flex h-full flex-col justify-between rounded-2xl border border-border bg-background p-6"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-brand">
                    <Building2 className="size-3.5" /> COOP PARTNER 0{idx + 1}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-primary text-balance">{partner.name}</h3>
                </div>
                <p className="mt-4 border-t border-border pt-3 text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">Delivered Scope: </span>
                  {partner.scope}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
