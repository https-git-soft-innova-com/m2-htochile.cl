"use client"

import { useEffect, useState } from "react"
import { Analytics } from "@vercel/analytics/next"
import { readConsent } from "@/lib/consent"

export const CONSENT_CHANGE_EVENT = "hto:consent-change"

// Vercel Analytics: solo en producción y solo con analítica aceptada.
export function AnalyticsGate() {
  const [allowed, setAllowed] = useState(false)

  useEffect(() => {
    const check = () => setAllowed(!!readConsent()?.analitica)
    check()
    window.addEventListener(CONSENT_CHANGE_EVENT, check)
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, check)
  }, [])

  if (process.env.NODE_ENV !== "production" || !allowed) return null
  return <Analytics />
}
