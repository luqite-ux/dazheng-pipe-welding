import type { Metadata } from 'next'
import { Suspense } from 'react'
import { loadPublicCatalog } from '@/lib/catalog'
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo/schema'
import { EQUIPMENT } from '@/lib/site-data-views'
import { PageHero } from '@/components/site/section-heading'
import { ProductCatalogFilter } from '@/components/site/product-catalog-filter'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Pipe Fitting Welding & Assemblies',
  description:
    'Browse custom pipe fitting welding, header manifold, prefabricated spool and Class D vessel series by Changshu Dazheng.',
  alternates: { canonical: '/products' },
}

export default async function ProductsPage() {
  const catalog = await loadPublicCatalog('en')
  const origin = `https://${catalog.tenant.domain || 'dazhengpiping.com'}`
  const bcSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${origin}/` },
    { name: 'Products', url: `${origin}/products` },
  ])

  return (
    <div className="bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(bcSchema) }} />
      <PageHero
        eyebrow="Fabrication Catalog"
        title="Welded Piping, Header Manifolds & Pressure Vessels"
        description="Every assembly is custom fabricated to customer isometrics, P&IDs or sample measurements using SUS 304/316L stainless steel, carbon steel or deoxidized copper."
      />

      <section className="border-b border-border bg-background py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Suspense fallback={null}>
            <ProductCatalogFilter categories={catalog.categories} products={catalog.products} />
          </Suspense>
        </div>
      </section>

      <section className="bg-background py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            Primary Fabrication Equipment Matrix
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-primary">Core Pipe Cutting, Welding &amp; Testing Machinery</h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-background">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-6 py-4 font-semibold">Machine Model</th>
                  <th className="px-6 py-4 font-semibold">Role in Pipe &amp; Vessel Fabrication</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {EQUIPMENT.map((item) => (
                  <tr key={item.code}>
                    <td className="px-6 py-4 font-mono font-semibold text-brand">{item.code}</td>
                    <td className="px-6 py-4 text-foreground">{item.role}</td>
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
