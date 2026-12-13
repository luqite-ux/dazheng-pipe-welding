'use client'

import Image from 'next/image'
import { useState } from 'react'
import { WORKSHOP_GALLERY_GROUPS } from '@/lib/site-data-views'

export function FactoryBayGallery() {
  const [activeTab, setActiveTab] = useState(WORKSHOP_GALLERY_GROUPS[0]?.id || 'cutting')
  const group = WORKSHOP_GALLERY_GROUPS.find((g) => g.id === activeTab) || WORKSHOP_GALLERY_GROUPS[0]

  return (
    <div>
      <div className="flex flex-wrap gap-2 border-b border-border pb-5" role="tablist" aria-label="Workshop photo bays">
        {WORKSHOP_GALLERY_GROUPS.map((g) => {
          const active = g.id === group.id
          return (
            <button
              key={g.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(g.id)}
              className={`rounded-full border px-4 py-2 text-xs font-medium ${
                active
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-background text-foreground hover:border-primary'
              }`}
            >
              {g.label} ({g.items.length})
            </button>
          )
        })}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {group.items.map((item) => (
          <figure key={item.key} className="overflow-hidden rounded-2xl border border-border bg-background">
            <div className="relative aspect-[4/3] w-full bg-background">
              <Image
                src={item.url}
                alt={item.caption}
                fill
                sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="border-t border-border px-4 py-2.5 text-xs text-muted-foreground">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}
