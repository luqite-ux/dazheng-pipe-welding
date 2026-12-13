'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Viewport-gated reveal wrapper complying strictly with VIS-MOTION-NO-PREMATURE-COMPLETION:
 * never marks elements revealed on a blind timer before intersecting the viewport.
 */
export function MotionReveal({
  children,
  className = '',
  delayMs = 0,
}: {
  children: React.ReactNode
  className?: string
  delayMs?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRevealed(true)
      return
    }
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true)
            observer.disconnect()
            break
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      data-revealed={revealed ? 'true' : 'false'}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`hq-reveal ${className}`}
    >
      {children}
    </div>
  )
}

export function CountUpMetric({
  value,
  from = 0,
  format = 'plain',
  suffix = '',
  to2,
}: {
  value: number
  from?: number
  format?: 'plain' | 'comma' | 'range'
  suffix?: string
  to2?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState<string>(() => formatValue(value, format, suffix, to2))
  const startedRef = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') {
      setDisplay(formatValue(value, format, suffix, to2))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || startedRef.current) return
        startedRef.current = true
        observer.disconnect()
        const duration = 680
        const startTime = performance.now()
        const step = (now: number) => {
          const t = Math.min(1, (now - startTime) / duration)
          const eased = 1 - Math.pow(1 - t, 3)
          const current = Math.round(from + (value - from) * eased)
          const currentTo2 = to2 !== undefined ? Math.round(from + (to2 - from) * eased) : undefined
          setDisplay(formatValue(current, format, suffix, currentTo2))
          if (t < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      },
      { threshold: 0.2 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [value, from, format, suffix, to2])

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  )
}

function formatValue(val: number, format: 'plain' | 'comma' | 'range', suffix: string, to2?: number) {
  if (format === 'range' && to2 !== undefined) return `${val}\u2013${to2}${suffix}`
  if (format === 'comma') return `${val.toLocaleString('en-US')}${suffix}`
  return `${val}${suffix}`
}
