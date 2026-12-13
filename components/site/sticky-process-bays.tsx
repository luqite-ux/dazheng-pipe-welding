'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BAYS } from '@/lib/site-data-views'
import { SectionHeading } from './section-heading'

export function StickyProcessBays() {
  const [activeIdx, setActiveIdx] = useState(0)

  return (
    <section className="border-b border-border bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <SectionHeading
                eyebrow="4-Bay Welding Workflow"
                title="From Laser Saddle Coping to 4DSB-10 Hydrotest"
                description="Every prefabricated piping spool, multi-branch header manifold and Class D pressure vessel passes four shop-controlled bays at our Changshu facility."
              />

              <nav aria-label="Workshop process stages" className="mt-8 flex flex-col border-t border-border">
                {BAYS.map((bay, idx) => {
                  const isActive = activeIdx === idx
                  return (
                    <a
                      key={bay.title}
                      href={`#bay-step-${idx + 1}`}
                      onClick={() => setActiveIdx(idx)}
                      className={`flex items-center justify-between border-b border-border py-3.5 text-left transition-colors ${
                        isActive ? 'text-primary font-semibold' : 'text-muted-foreground hover:text-primary'
                      }`}
                    >
                      <span className="flex items-center gap-3 text-sm">
                        <span className="font-mono text-xs text-brand">0{idx + 1}</span>
                        {bay.title}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">{bay.equipment}</span>
                    </a>
                  )
                })}
              </nav>

              <div className="mt-6">
                <Button asChild variant="outline" className="rounded-full border-border bg-background text-primary hover:border-primary">
                  <Link href="/factory">
                    View Full 39+ Equipment Ledger <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-7">
            {BAYS.map((bay, idx) => (
              <article
                id={`bay-step-${idx + 1}`}
                key={bay.title}
                onMouseEnter={() => setActiveIdx(idx)}
                className="overflow-hidden rounded-2xl border border-border bg-background"
              >
                <div className="relative aspect-[16/10] w-full border-b border-border bg-background">
                  <Image
                    src={bay.image}
                    alt={`${bay.title} using ${bay.equipment}`}
                    fill
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand">
                      Bay 0{idx + 1} · {bay.equipment}
                    </span>
                  </div>
                  <h3 className="mt-2 text-xl font-semibold text-primary">{bay.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{bay.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
