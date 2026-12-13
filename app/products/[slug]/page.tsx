import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, CheckCircle2, Wrench } from 'lucide-react'
import { loadPublicCatalog } from '@/lib/catalog'
import { buildB2BProductSchema, buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo/schema'
import { clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo/host-guard'
import { ProductDetailActions } from '@/components/site/product-detail-actions'
import { ProductCard } from '@/components/site/product-card'

export const revalidate = 60

export async function generateStaticParams() {
  try {
    const catalog = await loadPublicCatalog('en')
    return catalog.products.map((p) => ({ slug: p.slug }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  try {
    const catalog = await loadPublicCatalog('en')
    const product = catalog.products.find((p) => p.slug === slug)
    if (!product) return { title: 'Product Not Found' }
    const title = clampSeoText(product.seoTitle || `${product.name} (${product.sku})`, 48)
    const description = clampSeoText(product.seoDescription || product.summary, 155)
    return {
      title,
      description,
      alternates: { canonical: `/products/${product.slug}` },
      openGraph: {
        title,
        description,
        url: `/products/${product.slug}`,
        images: [{ url: product.image, alt: product.name }],
      },
    }
  } catch {
    return { title: 'Product Specification' }
  }
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const catalog = await loadPublicCatalog('en')
  const product = catalog.products.find((p) => p.slug === slug)
  if (!product) notFound()

  const related = catalog.products.filter((p) => p.slug !== product.slug).slice(0, 4)
  const formal = resolveCanonicalFormalHost(process.env.FORMAL_DOMAIN || null)
  const origin = `https://${formal || catalog.tenant.domain || 'dazhengpiping.com'}`

  const productSchema = buildB2BProductSchema({
    name: product.name,
    sku: product.sku,
    url: `${origin}/products/${product.slug}`,
    image: product.image,
    brandName: catalog.tenant.brandShort,
    manufacturerName: catalog.tenant.legalName,
    description: product.summary,
    category: product.categoryName,
    additionalProperty: product.specs.map(([name, value]) => ({ name, value })),
  })

  const bcSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${origin}/` },
    { name: 'Products', url: `${origin}/products` },
    { name: product.name, url: `${origin}/products/${product.slug}` },
  ])

  return (
    <div className="bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(bcSchema) }} />

      <div className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 text-xs lg:px-8">
          <Link href="/products" className="inline-flex items-center gap-1.5 font-medium text-primary hover:text-brand">
            <ArrowLeft className="size-3.5" /> Back to All Products
          </Link>
          <span className="font-mono text-muted-foreground">{product.categoryName}</span>
        </div>
      </div>

      <section className="border-b border-border bg-background py-12 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-border bg-background">
              <Image
                src={product.image}
                alt={`${product.name} ${product.sku}`}
                fill
                priority
                sizes="(min-width:1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand">{product.sku}</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-primary md:text-4xl">{product.name}</h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{product.summary}</p>
            {product.overview && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{product.overview}</p>}

            <div className="mt-5 flex flex-wrap gap-2">
              {product.materials.map((m) => (
                <span key={m} className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-primary">
                  Material: {m}
                </span>
              ))}
              {product.badges.map((b) => (
                <span key={b} className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground">
                  {b}
                </span>
              ))}
            </div>

            <ProductDetailActions sku={product.sku} name={product.name} />

            {/* Parametric Technical Specification Table */}
            <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-background">
              <div className="border-b border-border px-5 py-3">
                <h2 className="text-sm font-semibold text-primary">Parametric Engineering Specifications</h2>
              </div>
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-border">
                  {product.specs.map(([key, value]) => (
                    <tr key={key}>
                      <th scope="row" className="w-40 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {key}
                      </th>
                      <td className="px-5 py-3.5 text-foreground">{value}</td>
                    </tr>
                  ))}
                  <tr>
                    <th scope="row" className="w-40 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Fabrication Flow
                    </th>
                    <td className="px-5 py-3.5 text-foreground">
                      <ul className="flex flex-wrap gap-2">
                        {product.processes.map((proc) => (
                          <li key={proc} className="inline-flex items-center gap-1 text-xs">
                            <CheckCircle2 className="size-3.5 text-brand" /> {proc}
                          </li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="w-40 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Workshop Equipment
                    </th>
                    <td className="px-5 py-3.5 font-mono text-xs font-semibold text-brand">
                      <span className="inline-flex items-center gap-1.5">
                        <Wrench className="size-3.5" /> {product.equipment.join(' · ')}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {product.features.length > 0 && (
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-background p-5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-brand">Key Engineering Features</h3>
                  <ul className="mt-3 space-y-2 text-xs text-foreground">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-brand" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {product.applications.length > 0 && (
                  <div className="rounded-2xl border border-border bg-background p-5">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-brand">Primary Applications</h3>
                    <ul className="mt-3 space-y-2 text-xs text-foreground">
                      {product.applications.map((a) => (
                        <li key={a} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-brand" />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-background py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="text-2xl font-semibold text-primary">Related Fabricated Assemblies</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
