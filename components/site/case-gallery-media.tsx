'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface CaseGalleryMediaProps {
  title: string
  image: string
  gallery: string[]
}

export function CaseGalleryMedia({ title, image, gallery }: CaseGalleryMediaProps) {
  const images = gallery.length > 0 ? Array.from(new Set([image, ...gallery])) : [image]
  const [activeIndex, setActiveIndex] = useState(0)
  const currentUrl = images[activeIndex] ?? image
  const hasMultiple = images.length > 1

  const showPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  const showNext = () => {
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  return (
    <div className="flex flex-col border-b border-border bg-background lg:col-span-5 lg:border-b-0 lg:border-r">
      <div className="group relative aspect-[4/3] w-full flex-1 overflow-hidden bg-background lg:min-h-[280px] lg:aspect-auto">
        <Image
          key={currentUrl}
          src={currentUrl}
          alt={`${title} photo ${activeIndex + 1} of ${images.length}`}
          fill
          sizes="(min-width:1024px) 42vw, 100vw"
          className="object-cover transition-opacity duration-200"
        />

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={showPrev}
              aria-label={`Previous photo for ${title}`}
              className="absolute left-3 top-1/2 z-10 inline-flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border bg-background/90 text-primary shadow-sm transition hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label={`Next photo for ${title}`}
              className="absolute right-3 top-1/2 z-10 inline-flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border bg-background/90 text-primary shadow-sm transition hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ChevronRight className="size-4" />
            </button>
            <span
              aria-live="polite"
              className="absolute bottom-3 right-3 z-10 rounded-full border border-border bg-background/90 px-2.5 py-0.5 font-mono text-xs font-medium text-primary"
            >
              {activeIndex + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {hasMultiple && (
        <div
          role="group"
          aria-label={`${title} photo thumbnails`}
          className="grid grid-cols-4 gap-2 border-t border-border bg-background p-3"
        >
          {images.map((gUrl, gIdx) => {
            const isActive = gIdx === activeIndex
            return (
              <button
                key={gUrl}
                type="button"
                onClick={() => setActiveIndex(gIdx)}
                aria-label={`Show photo ${gIdx + 1} of ${images.length} for ${title}`}
                aria-pressed={isActive}
                className={`relative aspect-[4/3] min-h-[44px] w-full cursor-pointer overflow-hidden rounded-lg border bg-background transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 ${
                  isActive
                    ? 'border-primary ring-2 ring-primary ring-offset-1 opacity-100'
                    : 'border-border opacity-75 hover:border-primary/60 hover:opacity-100'
                }`}
              >
                <Image
                  src={gUrl}
                  alt={`${title} thumbnail ${gIdx + 1}`}
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
