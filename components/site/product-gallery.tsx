'use client'

import Image from 'next/image'
import { useState } from 'react'

export function ProductGallery({
  images,
  alt,
}: {
  images: string[]
  alt: string
}) {
  const validImages = images.length > 0 ? images : ['/images/product-header-manifold.jpg']
  const [activeIndex, setActiveIndex] = useState(0)
  const current = validImages[activeIndex] || validImages[0]

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-border bg-background">
        <Image
          src={current}
          alt={alt}
          fill
          priority
          sizes="(min-width:1024px) 46vw, 100vw"
          className="object-cover"
        />
      </div>

      {validImages.length > 1 && (
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-5" role="list" aria-label="Product gallery views">
          {validImages.map((src, idx) => {
            const selected = idx === activeIndex
            return (
              <button
                key={src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View image ${idx + 1} of ${validImages.length}`}
                aria-pressed={selected}
                className={`relative aspect-square overflow-hidden rounded-xl border bg-background transition-all ${
                  selected
                    ? 'border-primary ring-2 ring-primary/30'
                    : 'border-border opacity-75 hover:border-primary/60 hover:opacity-100'
                }`}
              >
                <Image
                  src={src}
                  alt={`${alt} view ${idx + 1}`}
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
