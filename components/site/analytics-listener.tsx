'use client'

import { useEffect } from 'react'
import { initStandardConversionTracking } from '@/lib/analytics/events'

export function AnalyticsListener() {
  useEffect(() => {
    return initStandardConversionTracking({ locales: ['en'], thankYouSegment: 'thank-you' })
  }, [])
  return null
}
