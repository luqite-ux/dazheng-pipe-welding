import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'RFQ Submitted',
  robots: { index: false, follow: false },
}

export default function ThankYouPage() {
  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-xl px-4 text-center">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full border border-border bg-background text-brand">
          <CheckCircle2 className="size-7" />
        </div>
        <h1 className="mt-6 text-3xl font-semibold text-primary">Engineering Inquiry Recorded</h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          Thank you for submitting your pipe fitting welding specification. Our Changshu engineering and estimating desk reviews all drawings and material bills carefully.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild className="rounded-full bg-primary px-6 text-primary-foreground">
            <Link href="/products">Browse More Products</Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full border-border bg-background px-6 text-primary hover:border-primary">
            <Link href="/">Return Home</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
