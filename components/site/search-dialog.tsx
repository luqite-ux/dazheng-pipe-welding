'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import type { StoreProduct } from '@/lib/catalog'

export function SearchDialog({
  open,
  onOpenChange,
  products,
}: {
  open: boolean
  onOpenChange: (v: boolean) => void
  products: StoreProduct[]
}) {
  const [q, setQ] = useState('')
  const results = useMemo(() => {
    const t = q.trim().toLowerCase()
    if (!t) return products
    return products.filter((p) =>
      [p.sku, p.name, p.summary, ...p.materials].join(' ').toLowerCase().includes(t),
    )
  }, [q, products])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-background sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-primary">Search products</DialogTitle>
          <DialogDescription>Search by SKU, product name or material.</DialogDescription>
        </DialogHeader>
        <Input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="e.g. DZ-HM-500, manifold, 316L"
          aria-label="Search products"
          className="rounded-full"
        />
        <ul className="max-h-72 overflow-y-auto overscroll-contain">
          {results.length === 0 && <li className="py-6 text-center text-sm text-muted-foreground">No matching products.</li>}
          {results.map((p) => (
            <li key={p.slug} className="border-b border-border last:border-0">
              <Link
                href={`/products/${p.slug}`}
                onClick={() => onOpenChange(false)}
                className="flex items-center justify-between gap-3 py-3 hover:text-brand"
              >
                <span className="text-sm">{p.name}</span>
                <span className="font-mono text-xs text-brand">{p.sku}</span>
              </Link>
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  )
}
