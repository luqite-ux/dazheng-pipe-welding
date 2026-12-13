'use client'

import Link from 'next/link'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useRfq } from '@/lib/rfq'

export function ProductDetailActions({ sku, name }: { sku: string; name: string }) {
  const { add } = useRfq()
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <Button
        type="button"
        onClick={() => add({ sku, name })}
        className="rounded-full bg-primary px-6 text-primary-foreground hover:bg-primary/90"
      >
        <Plus className="size-4" /> Add {sku} to RFQ Basket
      </Button>
      <Button asChild variant="outline" className="rounded-full border-border bg-background px-6 text-primary hover:border-primary">
        <Link href="/contact#rfq">Request Drawing Quote</Link>
      </Button>
    </div>
  )
}
