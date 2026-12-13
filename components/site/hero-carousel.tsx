'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState, type CSSProperties } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Layers, ShieldCheck, Wrench } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { StoreProduct } from '@/lib/catalog'
import { HERO_BANNER_URLS } from '@/lib/site-data-views'

type HeroSlide = {
  id: string
  image: string
  alt: string
  zone: 'left' | 'right'
  eyebrow: string
  title: string
  subtitle: string
  primaryCta: { label: string; href: string }
  secondaryCta: { label: string; href: string }
}

const SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    image: HERO_BANNER_URLS.slide1,
    alt: 'Changshu Dazheng Electromechanical Equipment manufacturing campus',
    zone: 'left',
    eyebrow: 'CHANGSHU · PIPE FITTING WELDING',
    title: 'Precision Pipe Fitting Welding & Prefabricated Piping Spools',
    subtitle:
      'Custom stainless and carbon steel multi-branch manifolds, Class D stationary pressure vessels and modular process skids engineered to drawing.',
    primaryCta: { label: 'Explore 3D Welding Lab', href: '#three-welding-studio' },
    secondaryCta: { label: 'Browse Products', href: '/products' },
  },
  {
    id: 'slide-2',
    image: HERO_BANNER_URLS.slide2,
    alt: 'Stainless steel multi-branch header manifold TIG weld inspection',
    zone: 'right',
    eyebrow: 'TD-G6024 LASER COPING · GTH3030 SEAM WELDER',
    title: 'Multi-Branch Header Manifolds & Automated TIG Seam Integrity',
    subtitle:
      'Laser-coped saddle branches and column-and-boom orbital welding verified by 4DSB-10 hydrostatic pressure testing.',
    primaryCta: { label: 'View Piping Series', href: '/products/dz-hm-500' },
    secondaryCta: { label: 'Request Quotation', href: '/contact#rfq' },
  },
  {
    id: 'slide-3',
    image: HERO_BANNER_URLS.slide3,
    alt: 'Industrial pressure vessel and heat exchanger equipment bay',
    zone: 'left',
    eyebrow: 'CLASS D LICENSE TS2232D94-2024 · ISO 9001:2015',
    title: 'Shell-and-Tube Exchangers, Vessels & Skid Systems',
    subtitle:
      '3,200 m² Changshu plant delivering 20–50 t/month fabricated assemblies for industrial equipment & chemical plants.',
    primaryCta: { label: 'View Certificates', href: '/quality' },
    secondaryCta: { label: 'Engineering Cases', href: '/cases' },
  },
]

export function HeroCarousel({
  products,
  overrideTitle,
  overrideSubtitle,
  titleStyle,
  subtitleStyle,
}: {
  products: StoreProduct[]
  overrideTitle?: string
  overrideSubtitle?: string
  titleStyle?: CSSProperties
  subtitleStyle?: CSSProperties
}) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [quickSlug, setQuickSlug] = useState(products[0]?.slug || 'dz-hm-500')

  useEffect(() => {
    if (paused) return
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length)
    }, 6500)
    return () => clearInterval(timer)
  }, [paused])

  const slide = SLIDES[active]
  const isRightDarkZone = slide.zone === 'right'
  const effectiveTitle = active === 0 && overrideTitle ? overrideTitle : slide.title
  const effectiveSubtitle = active === 0 && overrideSubtitle ? overrideSubtitle : slide.subtitle

  return (
    <section
      aria-label="Featured pipe fitting welding capabilities"
      className="border-b border-border bg-background"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Desktop Adaptive Safe-Zone Carousel */}
      <div className="relative hidden h-[520px] w-full overflow-hidden bg-background lg:block xl:h-[560px]">
        {SLIDES.map((s, idx) => (
          <div
            key={s.id}
            aria-hidden={idx !== active}
            className={`absolute inset-0 transition-opacity duration-500 ${
              idx === active ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
            }`}
          >
            <Image
              src={s.image}
              alt={s.alt}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        ))}

        {isRightDarkZone && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-[5] w-[62%] bg-gradient-to-l from-[#07153F]/88 via-[#07153F]/62 to-transparent"
          />
        )}

        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-8">
          <div
            className={
              isRightDarkZone
                ? 'ml-auto w-[46%] max-w-xl text-right'
                : 'mr-auto w-[44%] max-w-lg text-left'
            }
          >
            <p
              className={`inline-block rounded-full border px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] ${
                isRightDarkZone
                  ? 'border-white/30 bg-[#0C236B]/85 text-sky-200'
                  : 'border-border bg-background text-brand'
              }`}
            >
              {slide.eyebrow}
            </p>
            <h1
              style={titleStyle}
              className={`hq-typography mt-4 text-4xl font-semibold leading-[1.1] tracking-tight text-balance xl:text-[42px] ${
                isRightDarkZone ? 'text-white' : 'text-primary'
              }`}
            >
              {effectiveTitle}
            </h1>
            <p
              style={subtitleStyle}
              className={`hq-typography mt-4 text-base leading-relaxed text-pretty ${
                isRightDarkZone ? 'text-white/90' : 'text-foreground/80'
              }`}
            >
              {effectiveSubtitle}
            </p>
            <div className={`mt-6 flex flex-wrap gap-3 ${isRightDarkZone ? 'justify-end' : 'justify-start'}`}>
              <Button
                asChild
                className={
                  isRightDarkZone
                    ? 'rounded-full bg-white px-6 text-primary hover:bg-white/90'
                    : 'rounded-full bg-primary px-6 text-primary-foreground hover:bg-primary/90'
                }
              >
                <Link href={slide.primaryCta.href}>
                  {slide.primaryCta.label} <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className={
                  isRightDarkZone
                    ? 'rounded-full border-white/50 bg-[#0C236B]/70 px-6 text-white hover:bg-[#0C236B]'
                    : 'rounded-full border-border bg-background px-6 text-primary hover:border-primary'
                }
              >
                <Link href={slide.secondaryCta.href}>{slide.secondaryCta.label}</Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-full border border-border bg-background/95 px-3 py-1.5 shadow-sm">
          <button
            type="button"
            onClick={() => setActive((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
            aria-label="Previous hero slide"
            className="rounded-full p-1 text-primary hover:text-brand"
          >
            <ChevronLeft className="size-4" />
          </button>
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose slide">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === active}
                aria-label={`Slide ${idx + 1}: ${s.title}`}
                onClick={() => setActive(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === active ? 'w-6 bg-primary' : 'w-2 bg-border hover:bg-brand'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setActive((prev) => (prev + 1) % SLIDES.length)}
            aria-label="Next hero slide"
            className="rounded-full p-1 text-primary hover:text-brand"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>

      {/* Mobile 390px Clean Stacked Architecture */}
      <div className="lg:hidden">
        <div className="relative aspect-[12/5] w-full overflow-hidden border-b border-border bg-background">
          <Image
            src={slide.image}
            alt={slide.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div className="bg-background px-4 py-6">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-brand">
              {slide.eyebrow}
            </span>
            <div className="flex items-center gap-1">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Select mobile slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${idx === active ? 'w-5 bg-primary' : 'w-2 bg-border'}`}
                />
              ))}
            </div>
          </div>
          <h1 style={titleStyle} className="hq-typography mt-3 text-2xl font-semibold leading-tight text-primary text-balance">
            {effectiveTitle}
          </h1>
          <p style={subtitleStyle} className="hq-typography mt-3 text-sm leading-relaxed text-muted-foreground">
            {effectiveSubtitle}
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Button asChild className="rounded-full bg-primary text-primary-foreground">
              <Link href={slide.primaryCta.href}>{slide.primaryCta.label}</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full border-border bg-background text-primary">
              <Link href={slide.secondaryCta.href}>{slide.secondaryCta.label}</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Quick Spec & Capability Bar */}
      <div className="border-t border-border bg-background">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-4 px-4 py-4 md:grid-cols-12 lg:px-8">
          <div className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground md:col-span-7">
            <span className="inline-flex items-center gap-1.5 font-medium text-primary">
              <Wrench className="size-3.5 shrink-0 text-brand" /> Pipe Coping &amp; Orbital TIG
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-primary">
              <ShieldCheck className="size-3.5 shrink-0 text-brand" /> Class D TS2232D94-2024
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-primary">
              <Layers className="size-3.5 shrink-0 text-brand" /> SUS 304 / 316L · Copper · Steel
            </span>
          </div>
          <div className="flex min-w-0 w-full items-center gap-2 md:col-span-5 md:justify-end">
            <label htmlFor="hero-spec-jump" className="sr-only">
              Jump to product specification
            </label>
            <select
              id="hero-spec-jump"
              value={quickSlug}
              onChange={(e) => setQuickSlug(e.target.value)}
              className="h-9 w-full min-w-0 flex-1 truncate rounded-full border border-border bg-background px-3 text-xs text-foreground md:max-w-[260px]"
            >
              {products.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.sku} — {p.name}
                </option>
              ))}
            </select>
            <Button asChild size="sm" variant="outline" className="shrink-0 rounded-full border-border bg-background text-primary hover:border-primary">
              <Link href={`/products/${quickSlug}`}>Inspect SKU &rarr;</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
