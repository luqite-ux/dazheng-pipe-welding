'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ChevronDown, Menu, ShoppingBag, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import type { StoreCategory, StoreProduct, StoreTenantProfile } from '@/lib/catalog'
import { useRfq } from '@/lib/rfq'
import { RfqDrawer } from './rfq-drawer'
import { SearchDialog } from './search-dialog'

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/cases', label: 'Cases' },
  { href: '/factory', label: 'Manufacturing' },
  { href: '/quality', label: 'Quality & Certs' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

function MegaMenu({
  categories,
  products,
  onNavigate,
}: {
  categories: StoreCategory[]
  products: StoreProduct[]
  onNavigate: () => void
}) {
  return (
    <div className="absolute left-1/2 top-full z-50 w-[min(960px,92vw)] -translate-x-1/2 pt-3">
      <div className="rounded-2xl border border-border bg-background shadow-[0_24px_60px_-30px_rgba(12,35,107,0.35)]">
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Fabrication Catalog · {categories.length} Categories / {products.length} Core Series
          </p>
          <Link
            href="/products"
            onClick={onNavigate}
            className="text-xs font-semibold text-primary underline-offset-4 hover:text-brand hover:underline"
          >
            View All Products &amp; Equipment Matrix &rarr;
          </Link>
        </div>
        <div className="grid max-h-[70vh] grid-cols-3 gap-0 overflow-y-auto">
          {categories.map((cat, i) => {
            const items = products.filter((p) => p.categorySlug === cat.slug)
            return (
              <div key={cat.slug} className={`p-5 ${i > 0 ? 'border-l border-border' : ''}`}>
                <Link
                  href={`/products?category=${encodeURIComponent(cat.slug)}`}
                  onClick={onNavigate}
                  className="block text-sm font-semibold text-primary text-balance hover:text-brand hover:underline"
                >
                  {cat.name}
                </Link>
                <ul className="mt-4 flex flex-col gap-3">
                  {items.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/products/${p.slug}`}
                        onClick={onNavigate}
                        className="group flex items-center gap-3 rounded-lg p-1 hover:border-primary"
                      >
                        <span className="relative size-12 shrink-0 overflow-hidden rounded-md border border-border bg-background">
                          <Image src={p.image} alt={p.name} fill sizes="48px" className="object-cover" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-mono text-xs text-brand">{p.sku}</span>
                          <span className="block truncate text-sm text-foreground">{p.name}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export function SiteHeader({
  tenant,
  categories,
  products,
  navItems,
  navTypographyStyle,
}: {
  tenant: StoreTenantProfile
  categories: StoreCategory[]
  products: StoreProduct[]
  navItems?: { label: string; href: string }[]
  navTypographyStyle?: CSSProperties
}) {
  const pathname = usePathname()
  const { items, setOpen } = useRfq()
  const [mega, setMega] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)

  const links = navItems && navItems.length > 0 ? navItems : NAV

  useEffect(() => {
    setMega(false)
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMega(false)
    const onClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setMega(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  const linkCls = (href: string) =>
    `hq-typography rounded-full px-3.5 py-2 text-sm transition-colors ${
      isActive(href)
        ? 'bg-sky-100 text-[#0369a1] font-semibold ring-1 ring-brand/30'
        : 'text-foreground hover:bg-sky-50/80 hover:text-[#0369a1]'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 lg:px-8">
        <Link href="/" aria-label={`${tenant.brandShort} home`} className="shrink-0">
          <Image
            src={tenant.logoUrl}
            alt={tenant.brandShort}
            width={800}
            height={136}
            priority
            className="h-7 w-auto object-contain md:h-8"
          />
        </Link>

        <nav aria-label="Primary" className="hidden flex-1 items-center justify-center gap-1 lg:flex">
          <Link href="/" style={navTypographyStyle} aria-current={isActive('/') ? 'page' : undefined} className={linkCls('/')}>
            Home
          </Link>
          <div ref={wrapRef} className="relative" onMouseEnter={() => setMega(true)} onMouseLeave={() => setMega(false)}>
            <button
              type="button"
              aria-expanded={mega}
              aria-haspopup="true"
              aria-current={isActive('/products') ? 'page' : undefined}
              onClick={() => setMega((v) => !v)}
              style={navTypographyStyle}
              className={`${linkCls('/products')} inline-flex items-center gap-1`}
            >
              Products
              <ChevronDown className={`size-4 transition-transform ${mega ? 'rotate-180' : ''}`} />
            </button>
            {mega && <MegaMenu categories={categories} products={products} onNavigate={() => setMega(false)} />}
          </div>
          {links
            .filter((n) => n.href !== '/' && n.href !== '/products')
            .map((n) => (
              <Link key={n.href} href={n.href} style={navTypographyStyle} aria-current={isActive(n.href) ? 'page' : undefined} className={linkCls(n.href)}>
                {n.label}
              </Link>
            ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setSearchOpen(true)} aria-label="Search products">
            <Search className="size-5" />
          </Button>
          <Button
            variant="outline"
            className="relative rounded-full border-border bg-background px-3 text-primary hover:border-primary"
            onClick={() => setOpen(true)}
            aria-label={`RFQ basket, ${items.length} items`}
          >
            <ShoppingBag className="size-4" />
            <span className="hidden sm:inline">RFQ Basket</span>
            <span className="ml-1 inline-flex min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-semibold text-primary-foreground">
              {items.length}
            </span>
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full lg:hidden" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[88vw] max-w-sm overflow-y-auto overscroll-contain bg-background">
              <SheetHeader>
                <SheetTitle className="text-primary">Menu</SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col px-4 pb-8">
                <Link href="/" className={`border-b border-border py-3 text-base ${isActive('/') ? 'font-semibold text-[#0369a1]' : ''}`}>
                  Home
                </Link>
                <Link href="/products" className="mt-4 flex items-center justify-between border-b border-border py-2 text-sm font-semibold text-primary">
                  All Products ({products.length} Series) <span>&rarr;</span>
                </Link>
                {categories.map((c) => (
                  <div key={c.slug} className="border-b border-border py-3">
                    <p className="text-sm font-semibold text-primary">{c.name}</p>
                    <ul className="mt-2 flex flex-col gap-1">
                      {products
                        .filter((p) => p.categorySlug === c.slug)
                        .map((p) => (
                          <li key={p.slug}>
                            <Link href={`/products/${p.slug}`} className="flex items-center gap-2 py-1 text-sm">
                              <span className="font-mono text-xs text-brand">{p.sku}</span>
                              <span className="truncate">{p.name}</span>
                            </Link>
                          </li>
                        ))}
                    </ul>
                  </div>
                ))}
                {links
                  .filter((n) => n.href !== '/' && n.href !== '/products')
                  .map((n) => (
                    <Link key={n.href} href={n.href} className={`border-b border-border py-3 text-base ${isActive(n.href) ? 'font-semibold text-[#0369a1]' : ''}`}>
                      {n.label}
                    </Link>
                  ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} products={products} />
      <RfqDrawer />
    </header>
  )
}
