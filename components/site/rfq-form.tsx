'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useRfq } from '@/lib/rfq'
import { trackConversionEvent } from '@/lib/analytics/events'
import { InquiryCaptchaField } from './inquiry-captcha-field'

export function RfqForm({ formScope = 'contact-main-rfq' }: { formScope?: string }) {
  const router = useRouter()
  const { items, clear } = useRfq()
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('')
  const [captchaRefresh, setCaptchaRefresh] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    const fd = new FormData(e.currentTarget)
    const captchaScope = String(fd.get('captchaScope') || '').trim()
    const captchaToken = String(fd.get('captchaToken') || '').trim()
    const captchaAnswer = String(fd.get('captchaAnswer') || '').trim()

    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter your contact name (at least 2 characters).')
      return
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid business email address.')
      return
    }
    if (!message.trim() || message.trim().length < 10) {
      setError('Please enter at least 10 characters describing material, dimensions or drawings.')
      return
    }
    if (!captchaToken || captchaAnswer.length !== 4) {
      setError('Please enter the 4-character verification code.')
      return
    }

    const combinedMessage = items.length
      ? `${message.trim()}\n\nSelected RFQ Basket:\n${items.map((i) => `- ${i.sku}: ${i.name}${i.note ? ` (${i.note})` : ''}`).join('\n')}`
      : message.trim()

    setSubmitting(true)
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim(),
          subject: items.length ? `RFQ (${items.map((i) => i.sku).join(', ')})` : 'Pipe Fitting Welding RFQ',
          message: combinedMessage,
          website,
          captchaScope,
          captchaToken,
          captchaAnswer,
        }),
      })
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
      if (!res.ok || !data.ok) {
        setError(data.error || 'Submission rejected. Please check verification code and retry.')
        setCaptchaRefresh((n) => n + 1)
        return
      }
      trackConversionEvent('generate_lead', { form_id: formScope, item_count: items.length })
      clear()
      router.push('/thank-you')
    } catch {
      setError('Network error while submitting RFQ. Please retry.')
      setCaptchaRefresh((n) => n + 1)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate data-form-scope={formScope} className="space-y-5">
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${formScope}-website`}>Website</label>
        <input
          id={`${formScope}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {items.length > 0 && (
        <div className="rounded-xl border border-border bg-background p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand">
            Included RFQ Basket Specifications ({items.length})
          </p>
          <ul className="mt-2 space-y-1 text-xs text-foreground">
            {items.map((item) => (
              <li key={item.key}>
                <span className="font-mono font-semibold text-primary">{item.sku}</span> — {item.name}
                {item.note ? ` (${item.note})` : ''}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor={`${formScope}-name`}>Full Name *</Label>
          <Input
            id={`${formScope}-name`}
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Engineering / Purchasing Contact"
            className="rounded-xl bg-background"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={`${formScope}-company`}>Company Name</Label>
          <Input
            id={`${formScope}-company`}
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company / Plant Name"
            className="rounded-xl bg-background"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor={`${formScope}-email`}>Business Email *</Label>
          <Input
            id={`${formScope}-email`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="rounded-xl bg-background"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={`${formScope}-phone`}>Phone / WhatsApp</Label>
          <Input
            id={`${formScope}-phone`}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+86 ... / +1 ..."
            className="rounded-xl bg-background"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor={`${formScope}-message`}>Pipe Material, Dimensions &amp; Drawing Specs *</Label>
        <Textarea
          id={`${formScope}-message`}
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Specify SUS 304/316L/carbon/copper, pipe OD & schedule, flange rating, pressure test requirement or drawing file notes (DWG/STEP/PDF)."
          className="rounded-xl bg-background"
        />
      </div>

      <InquiryCaptchaField answerName="captchaAnswer" refreshKey={captchaRefresh} />

      {error && (
        <p role="alert" className="rounded-xl border border-destructive/40 bg-background px-4 py-2.5 text-sm text-destructive">
          {error}
        </p>
      )}

      <Button
        type="submit"
        disabled={submitting}
        className="w-full rounded-full bg-primary py-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 sm:w-auto sm:px-8"
      >
        <Send className="size-4" /> {submitting ? 'Submitting RFQ...' : 'Submit Engineering RFQ'}
      </Button>
    </form>
  )
}
