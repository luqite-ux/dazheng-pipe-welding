export function ServiceExpiredPage(_props: { locale?: string } = {}) {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-background px-6 py-20 text-foreground">
      <div className="w-full max-w-xl rounded-2xl border border-border bg-background p-8 text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand">Service Notice</p>
        <h1 className="mt-4 text-3xl font-semibold text-primary">Website Service Has Expired</h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Please contact your service representative to renew and restore public website access.
        </p>
        <a
          className="mt-8 inline-flex rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          href="/admin/login"
        >
          Administrator Login
        </a>
      </div>
    </section>
  )
}
