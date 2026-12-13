'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { FAQ_GROUPS } from '@/lib/site-data-views'

export function FaqAccordion() {
  const [openKey, setOpenKey] = useState<string>('0-0')

  return (
    <div className="grid gap-8 md:grid-cols-2">
      {FAQ_GROUPS.map((group, gIdx) => (
        <div key={group.group} className="rounded-2xl border border-border bg-background p-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
            0{gIdx + 1} · {group.group}
          </p>
          <div className="mt-4 divide-y divide-border border-t border-border">
            {group.items.map((item, iIdx) => {
              const key = `${gIdx}-${iIdx}`
              const isOpen = openKey === key
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenKey(isOpen ? '' : key)}
                    className="flex w-full items-start justify-between gap-4 py-4 text-left text-sm font-medium text-primary hover:text-brand"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-primary' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-4 pr-6 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
