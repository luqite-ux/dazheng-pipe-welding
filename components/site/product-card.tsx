'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useRfq } from '@/lib/rfq'
import type { StoreProduct } from '@/lib/catalog'

export function ProductCard({ product }: { product: StoreProduct }) {
  const { add } = useRfq()
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card">
      <Link href={`/products/${product.slug}`} className="relative block aspect-square border-b border-border bg-background">
        <Image
          src={product.image}
          alt={`${product.name} ${product.sku}`}
          fill
          sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
          className="object-contain p-3"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-xs font-medium text-brand">{product.sku}</p>
        <h3 className="mt-1 text-lg font-semibold text-primary text-balance">{product.name}</h3>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {product.badges.map((b) => (
            <li key={b} className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">
              {b}
            </li>
          ))}
        </ul>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{product.summary}</p>
        <div className="mt-5 flex gap-2">
          <Button
            className="flex-1 rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={() => add({ sku: product.sku, name: product.name })}
          >
            <Plus className="size-4" /> Add to RFQ
          </Button>
          <Button asChild variant="outline" className="rounded-full border-border bg-background text-primary hover:border-primary">
            <Link href={`/products/${product.slug}`}>View Specs</Link>
          </Button>
        </div>
      </div>
    </article>
  )
}
