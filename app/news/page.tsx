import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { loadPublicCatalog } from '@/lib/catalog'
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo/schema'
import { PageHero } from '@/components/site/section-heading'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'News & Technical Updates',
  description: 'Technical fabrication notes, workshop releases and company dispatches from Changshu Dazheng.',
  alternates: { canonical: '/news' },
}

export default async function NewsPage() {
  const catalog = await loadPublicCatalog('en')
  const origin = `https://${catalog.tenant.domain || 'dazhengpiping.com'}`
  const bcSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${origin}/` },
    { name: 'News', url: `${origin}/news` },
  ])

  return (
    <div className="bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(bcSchema) }} />
      <PageHero
        eyebrow="Updates & Field Notes"
        title="News & Technical Dispatches"
        description="Published fabrication articles and project announcements from Changshu Dazheng appear here once released."
      />

      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          {catalog.articles.length === 0 ? (
            <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-background p-10 text-center">
              <div className="mx-auto flex size-12 items-center justify-center rounded-full border border-border bg-background text-brand">
                <FileText className="size-5" />
              </div>
              <h2 className="mt-4 text-xl font-semibold text-primary">No Published Articles Yet</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Verified engineering project dispatches and technical guides managed through our CMS appear here automatically when published.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button asChild className="rounded-full bg-primary text-primary-foreground">
                  <Link href="/cases">
                    Browse Engineering Cases <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="rounded-full border-border bg-background text-primary hover:border-primary">
                  <Link href="/products">Explore Products</Link>
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {catalog.articles.map((article) => (
                <article
                  key={article.id}
                  className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background"
                >
                  {article.featuredImage ? (
                    <Link href={`/news/${article.slug}`} className="relative block aspect-[16/10] border-b border-border bg-background">
                      <Image
                        src={article.featuredImage}
                        alt={article.title}
                        fill
                        sizes="(min-width:1024px) 32vw, (min-width:768px) 48vw, 100vw"
                        className="object-cover"
                      />
                    </Link>
                  ) : null}
                  <div className="flex flex-1 flex-col p-6">
                    {article.publishedAt && (
                      <p className="font-mono text-xs text-muted-foreground">
                        {new Date(article.publishedAt).toISOString().slice(0, 10)}
                      </p>
                    )}
                    <h2 className="mt-2 line-clamp-2 text-lg font-semibold text-primary">{article.title}</h2>
                    {article.excerpt && (
                      <p className="mt-2 flex-1 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {article.excerpt}
                      </p>
                    )}
                    <div className="mt-auto pt-4">
                      <Link
                        href={`/news/${article.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-brand"
                      >
                        Read Technical Note <ArrowRight className="size-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
