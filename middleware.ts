import { NextResponse, type NextRequest } from 'next/server'
import { SESSION_COOKIE } from './lib/admin-session'
import { isServiceGuardExcludedPath, isWebsiteServiceAvailable } from './lib/service-status'
import { evaluateHostSeoDecision } from './lib/seo/host-guard'
import { protectPreviewResponse } from './lib/site-content/preview-protection'

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // 0. Protect customer-proxied /admin/* routes (excluding /admin/login and /admin/logout)
  const isPublicAdmin = pathname.startsWith('/admin/login') || pathname.startsWith('/admin/logout')
  if (!isPublicAdmin && (pathname === '/admin' || pathname.startsWith('/admin/'))) {
    if (!request.cookies.get(SESSION_COOKIE)?.value) {
      const loginUrl = request.nextUrl.clone()
      loginUrl.pathname = '/admin/login'
      loginUrl.search = '?reason=unauthorized'
      return NextResponse.redirect(loginUrl)
    }
  }

  // 1. Service expiry guard on non-excluded public routes (fail-open)
  if (!isServiceGuardExcludedPath(pathname)) {
    const available = await isWebsiteServiceAvailable(request)
    if (!available) {
      return NextResponse.rewrite(new URL('/service-expired', request.url))
    }
  }

  // 2. Host canonical & preview-host indexing protection
  const reqHost = request.headers.get('x-forwarded-host') || request.headers.get('host') || request.nextUrl.hostname
  const canonicalHost = process.env.FORMAL_DOMAIN?.trim() || null
  const seoDecision = evaluateHostSeoDecision({
    requestHost: reqHost,
    canonicalHost,
    pathname,
    method: request.method,
  })

  if (seoDecision.action === 'redirect_permanent' && seoDecision.targetHost) {
    const targetUrl = request.nextUrl.clone()
    targetUrl.hostname = seoDecision.targetHost
    targetUrl.port = ''
    targetUrl.protocol = 'https:'
    return NextResponse.redirect(targetUrl, 308)
  }

  const response = NextResponse.next()
  for (const [key, value] of Object.entries(seoDecision.headers)) {
    response.headers.set(key, value)
  }

  // 3. Site-content preview cache/index protection
  protectPreviewResponse(response.headers, request.cookies.has('__Host-hq-site-preview'))
  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image).*)'],
}
