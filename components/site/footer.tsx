import Image from 'next/image'
import Link from 'next/link'
import type { StoreCategory, StoreTenantProfile } from '@/lib/catalog'

export function SiteFooter({
  tenant,
  categories,
}: {
  tenant: StoreTenantProfile
  categories: StoreCategory[]
}) {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <Link href="/" aria-label={`${tenant.brandShort} home`} className="inline-block rounded-md bg-background px-3 py-2">
            <Image src={tenant.logoUrl} alt={tenant.brandShort} width={800} height={136} className="h-7 w-auto object-contain" />
          </Link>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-primary-foreground/80">
            Custom pipe fitting welding, prefabricated piping spools, header manifolds, Class D stationary pressure
            vessels and modular process skids from Changshu, Jiangsu.
          </p>
          <address className="mt-5 flex flex-col gap-1 text-sm not-italic text-primary-foreground/90">
            <a href={tenant.phoneHref} className="hover:underline">
              {tenant.phone}
            </a>
            <a href={`mailto:${tenant.email}`} className="hover:underline">
              {tenant.email}
            </a>
            <span className="text-primary-foreground/80">{tenant.address}</span>
          </address>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-foreground/60">Products</p>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/products?category=${encodeURIComponent(c.slug)}`} className="hover:underline">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-foreground/60">Company</p>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            {[
              ['/cases', 'Cases'],
              ['/factory', 'Manufacturing'],
              ['/quality', 'Quality & Certs'],
              ['/about', 'About'],
              ['/news', 'News'],
              ['/contact', 'Contact'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/20">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-primary-foreground/70 lg:px-8">
          <span>&copy; {year} {tenant.legalName.replace(/\.+$/, '')}. All rights reserved.</span>
        </p>
      </div>
    </footer>
  )
}
