import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Admin Sign In',
  robots: { index: false, follow: false },
}

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; reason?: string }>
}) {
  const sp = await searchParams
  const err =
    sp.error ||
    (sp.reason === 'unauthorized' ? 'Please sign in to access the DAZHENGJIDIAN management console.' : '')

  return (
    <div className="mx-auto flex min-h-[75vh] w-full max-w-md flex-col justify-center bg-background px-6 py-16">
      <div className="rounded-2xl border border-border bg-card p-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
          Management Console
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-primary">
          DAZHENGJIDIAN Admin
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Sign in with your administrator credentials.
        </p>

        {err && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-primary/30 bg-background p-3 text-sm font-medium text-primary"
          >
            {err}
          </div>
        )}

        <form action="/api/auth/login" method="post" className="mt-6 space-y-4">
          <label className="block text-sm font-medium text-foreground">
            Email
            <input
              type="email"
              name="email"
              required
              autoComplete="username"
              className="mt-1.5 h-11 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/20"
            />
          </label>
          <label className="block text-sm font-medium text-foreground">
            Password
            <input
              type="password"
              name="password"
              required
              autoComplete="current-password"
              className="mt-1.5 h-11 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/20"
            />
          </label>
          <button
            type="submit"
            className="h-11 w-full rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  )
}
