import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { createSupabaseCaptchaContextFromEnv, verifyCaptchaSubmission } from '@/lib/inquiry-captcha'

export const dynamic = 'force-dynamic'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON request payload.' }, { status: 400 })
  }

  // Silent honeypot
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, id: null }, { status: 201 })
  }

  const name = String(body.name ?? '').trim()
  const email = String(body.email ?? '').trim()
  const company = String(body.company ?? '').trim()
  const phone = String(body.phone ?? '').trim()
  const country = String(body.country ?? '').trim()
  const subject = String(body.subject ?? body.interest ?? '').trim() || 'Engineering Pipe Welding RFQ'
  const message = String(body.message ?? '').trim()
  const captchaScope = String(body.captchaScope ?? '').trim()
  const captchaToken = String(body.captchaToken ?? '').trim()
  const captchaAnswer = String(body.captchaAnswer ?? '').trim()

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json({ ok: false, error: 'Please enter your name (2 to 120 characters).' }, { status: 400 })
  }
  if (!EMAIL_RE.test(email) || email.length > 200) {
    return NextResponse.json({ ok: false, error: 'Please enter a valid business email address.' }, { status: 400 })
  }
  if (message.length < 10 || message.length > 4000) {
    return NextResponse.json({ ok: false, error: 'Please provide pipe dimensions/requirements (10 to 4000 characters).' }, { status: 400 })
  }

  const secret = process.env.CAPTCHA_SECRET?.trim()
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID?.trim()

  if (!secret || !supabaseUrl || !serviceKey || !tenantId) {
    return NextResponse.json({ ok: false, error: 'Inquiry service is temporarily unavailable.' }, { status: 503 })
  }

  let captchaResult
  try {
    const { tenantId: captchaTenantId, siteScope, store } = createSupabaseCaptchaContextFromEnv(process.env, fetch)
    captchaResult = await verifyCaptchaSubmission({
      secret,
      store,
      tenantId: captchaTenantId,
      siteScope,
      scope: captchaScope,
      token: captchaToken,
      answer: captchaAnswer,
    })
  } catch {
    return NextResponse.json({ ok: false, error: 'Verification error. Please refresh the code and retry.' }, { status: 503 })
  }

  if (!captchaResult.ok) {
    const msg =
      captchaResult.code === 'expired'
        ? 'Verification code expired. Please enter the new code.'
        : 'Verification code did not match. Please enter the new code.'
    return NextResponse.json({ ok: false, error: msg, code: captchaResult.code }, { status: 400 })
  }

  const fullMessage = [
    country ? `Country/Region: ${country}` : '',
    message,
  ]
    .filter(Boolean)
    .join('\n')

  const db = createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  })

  const { data, error } = await db
    .from('inquiries')
    .insert({
      tenant_id: tenantId,
      name,
      email,
      phone: phone || null,
      company: company || null,
      subject,
      message: fullMessage,
      status: 'new',
    })
    .select('id')
    .single()

  if (error || !data) {
    return NextResponse.json({ ok: false, error: 'Failed to save inquiry. Please try again.' }, { status: 500 })
  }

  return NextResponse.json({ ok: true, id: data.id }, { status: 201 })
}
