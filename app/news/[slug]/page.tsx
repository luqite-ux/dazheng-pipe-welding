import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { loadPublicCatalog } from '@/lib/catalog'
import { clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo/host-guard'
import { buildArticleSchema, buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo/schema'

export const revalidate = 60

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  try {
    const catalog = await loadPublicCatalog('en')
    const article = catalog.articles.find((a) => a.slug === slug)
    if (!article) return { title: 'Article Not Found' }
    const title = clampSeoText(article.seoTitle || article.title, 48)
    const description = clampSeoText(article.seoDescription || article.excerpt, 155)
    return {
      title,
      description,
      alternates: { canonical: `/news/${article.slug}` },
      ...(article.featuredImage
        ? { openGraph: { title, description, url: `/news/${article.slug}`, images: [{ url: article.featuredImage, alt: article.title }] } }
        : {}),
    }
  } catch {
    return { title: 'Technical Note' }
  }
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const catalog = await loadPublicCatalog('en')
  const article = catalog.articles.find((a) => a.slug === slug)
  if (!article) notFound()

  const formal = resolveCanonicalFormalHost(process.env.FORMAL_DOMAIN || null)
  const origin = `https://${formal || catalog.tenant.domain || 'dazhengpiping.com'}`

  const artSchema = buildArticleSchema({
    headline: article.title,
    description: article.excerpt || article.title,
    url: `${origin}/news/${article.slug}`,
    image: article.featuredImage || undefined,
    datePublished: article.publishedAt || undefined,
    authorName: catalog.tenant.legalName,
    publisherName: catalog.tenant.brandShort,
    publisherLogo: catalog.tenant.logoUrl,
  })

  const bcSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${origin}/` },
    { name: 'News', url: `${origin}/news` },
    { name: article.title, url: `${origin}/news/${article.slug}` },
  ])

  return (
    <div className="bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(artSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(bcSchema) }} />

      <div className="border-b border-border bg-background">
        <div className="mx-auto max-w-4xl px-4 py-4 text-xs lg:px-8">
          <Link href="/news" className="inline-flex items-center gap-1.5 font-medium text-primary hover:text-brand">
            <ArrowLeft className="size-3.5" /> Back to News
          </Link>
        </div>
      </div>

      <article className="mx-auto max-w-4xl px-4 py-12 lg:px-8 lg:py-16">
        {article.publishedAt && (
          <p className="font-mono text-xs font-semibold text-brand">
            {new Date(article.publishedAt).toISOString().slice(0, 10)}
          </p>
        )}
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-primary md:text-4xl">{article.title}</h1>
        {article.excerpt && <p className="mt-4 text-base leading-relaxed text-muted-foreground">{article.excerpt}</p>}

        {article.featuredImage && (
          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border bg-background">
            <Image src={article.featuredImage} alt={article.title} fill sizes="900px" className="object-cover" />
          </div>
        )}

        <div className="mt-8 space-y-4 text-base leading-relaxed text-foreground">
          {article.content.split(/\n{2,}/).map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </article>
    </div>
  )
}
