'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import type { StoreCategory, StoreProduct } from '@/lib/catalog'
import { ProductCard } from './product-card'

export function ProductCatalogFilter({
  categories,
  products,
}: {
  categories: StoreCategory[]
  products: StoreProduct[]
}) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get('category')
  const validSlugs = useMemo(() => new Set(categories.map((c) => c.slug)), [categories])
  const resolvedParam = categoryParam && validSlugs.has(categoryParam) ? categoryParam : 'all'

  const [selectedCat, setSelectedCat] = useState<'all' | string>(resolvedParam)
  const [query, setQuery] = useState('')

  useEffect(() => {
    setSelectedCat(resolvedParam)
  }, [resolvedParam])

  const handleSelectCategory = (slug: 'all' | string) => {
    setSelectedCat(slug)
    const target = slug === 'all' ? '/products' : `/products?category=${encodeURIComponent(slug)}`
    router.replace(target, { scroll: false })
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter((p) => {
      if (selectedCat !== 'all' && p.categorySlug !== selectedCat) return false
      if (!q) return true
      return [p.sku, p.name, p.summary, ...p.materials, ...p.equipment].join(' ').toLowerCase().includes(q)
    })
  }, [selectedCat, query, products])

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-center">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter product category">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCat === 'all'}
            onClick={() => handleSelectCategory('all')}
            className={`rounded-full border px-4 py-2 text-xs font-medium ${
              selectedCat === 'all'
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-background text-foreground hover:border-primary'
            }`}
          >
            All Categories ({products.length})
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              role="tab"
              aria-selected={selectedCat === c.slug}
              onClick={() => handleSelectCategory(c.slug)}
              className={`rounded-full border px-4 py-2 text-xs font-medium ${
                selectedCat === c.slug
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-background text-foreground hover:border-primary'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter SKU, alloy or machine..."
            aria-label="Filter product catalog"
            className="rounded-full bg-background pl-9"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-border bg-background p-10 text-center">
          <p className="text-sm text-muted-foreground">No fabricated assemblies matched your filter criteria.</p>
        </div>
      ) : (
        <div
          className={
            filtered.length === 1
              ? 'mt-8 grid max-w-md gap-6'
              : filtered.length === 2
                ? 'mt-8 grid gap-6 md:grid-cols-2'
                : filtered.length === 3
                  ? 'mt-8 grid gap-6 md:grid-cols-3'
                  : 'mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4'
          }
        >
          {filtered.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </div>
  )
}
