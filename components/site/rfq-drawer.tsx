'use client'

import Link from 'next/link'
import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { useRfq } from '@/lib/rfq'

export function RfqDrawer() {
  const { items, remove, clear, open, setOpen } = useRfq()
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" className="flex w-[92vw] max-w-md flex-col bg-background">
        <SheetHeader>
          <SheetTitle className="text-primary">RFQ Basket</SheetTitle>
          <SheetDescription>Selected specifications are carried into your quotation request.</SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto overscroll-contain px-4">
          {items.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">
              Your basket is empty. Add a product or a 3D lab specification to start.
            </p>
          ) : (
            <ul>
              {items.map((i) => (
                <li key={i.key} className="flex items-start justify-between gap-3 border-b border-border py-4">
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-brand">{i.sku}</p>
                    <p className="text-sm font-medium">{i.name}</p>
                    {i.note && <p className="mt-1 text-xs text-muted-foreground">{i.note}</p>}
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => remove(i.key)} aria-label={`Remove ${i.sku}`}>
                    <Trash2 className="size-4" />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="flex flex-col gap-2 border-t border-border p-4">
          <Button asChild className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90" disabled={items.length === 0}>
            <Link href="/contact#rfq" onClick={() => setOpen(false)}>
              Request quotation
            </Link>
          </Button>
          {items.length > 0 && (
            <Button variant="ghost" className="rounded-full" onClick={clear}>
              Clear basket
            </Button>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
