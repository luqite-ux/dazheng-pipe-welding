'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Maximize2, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { CERTS, type CertItem } from '@/lib/site-data-views'

export function CertGallery({
  compact = false,
  excludeIds = [],
}: {
  compact?: boolean
  excludeIds?: string[]
}) {
  const [selected, setSelected] = useState<CertItem | null>(null)
  const items = excludeIds.length > 0 ? CERTS.filter((c) => !excludeIds.includes(c.id)) : CERTS
  const gridClass =
    items.length === 3 ? 'grid gap-6 md:grid-cols-3' : 'grid gap-6 md:grid-cols-2 lg:grid-cols-4'

  return (
    <>
      <div className={gridClass}>
        {items.map((cert) => (
          <article
            key={cert.id}
            className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background"
          >
            <button
              type="button"
              onClick={() => setSelected(cert)}
              aria-label={`Inspect ${cert.title} (${cert.number})`}
              className="group relative flex h-64 w-full items-center justify-center border-b border-border bg-background p-4 text-left"
            >
              {cert.compactThumb ? (
                <div className="relative flex items-center justify-center">
                  <Image
                    src={cert.image}
                    alt={`${cert.title} ${cert.number}`}
                    width={160}
                    height={220}
                    className="h-auto max-h-48 w-auto object-contain"
                  />
                </div>
              ) : (
                <div className="relative h-full w-full">
                  <Image
                    src={cert.image}
                    alt={`${cert.title} ${cert.number}`}
                    fill
                    sizes="(min-width:1024px) 24vw, (min-width:768px) 48vw, 100vw"
                    className="object-contain"
                  />
                </div>
              )}
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-primary shadow-xs group-hover:border-primary">
                <Maximize2 className="size-3" /> Enlarge
              </span>
            </button>

            <div className="flex flex-1 flex-col p-5">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-brand">
                <ShieldCheck className="size-3.5 shrink-0" />
                {cert.number}
              </p>
              <h3 className="mt-2 text-base font-semibold text-primary text-balance">{cert.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{cert.subtitle}</p>

              <dl className="mt-4 space-y-2 border-t border-border pt-4 text-xs">
                {(compact ? cert.rows.slice(0, 3) : cert.rows).map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-2">
                    <dt className="shrink-0 text-muted-foreground">{k}</dt>
                    <dd className="text-right font-medium text-foreground">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-auto pt-4">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setSelected(cert)}
                  className="w-full rounded-full border-border bg-background text-primary hover:border-primary"
                >
                  View Full Document
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <Dialog open={selected !== null} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-h-[92vh] overflow-y-auto overscroll-contain bg-background sm:max-w-3xl">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="text-primary">{selected.title}</DialogTitle>
                <DialogDescription>
                  {selected.subtitle} · {selected.number}
                </DialogDescription>
              </DialogHeader>
              <div className="mt-2 grid gap-6 md:grid-cols-12">
                <div className="flex items-center justify-center rounded-xl border border-border bg-background p-4 md:col-span-7">
                  <Image
                    src={selected.image}
                    alt={`${selected.title} verified scan`}
                    width={selected.compactThumb ? 240 : 960}
                    height={selected.compactThumb ? 320 : 1200}
                    className="h-auto max-h-[60vh] w-auto object-contain"
                  />
                </div>
                <div className="md:col-span-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand">Verification Summary</p>
                  <dl className="mt-3 divide-y divide-border text-sm">
                    {selected.rows.map(([k, v]) => (
                      <div key={k} className="py-2.5">
                        <dt className="text-xs text-muted-foreground">{k}</dt>
                        <dd className="mt-0.5 font-medium text-foreground">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
