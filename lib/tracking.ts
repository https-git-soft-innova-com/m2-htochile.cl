import { hasTrackingConsent, readConsent } from "@/lib/consent"

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[]
  }
}

// Empuja un evento al dataLayer solo si el visitante aceptó analítica o marketing.
// Sin consentimiento no encola nada.
export function trackEvent(nombre: string, parametros: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return
  if (!hasTrackingConsent(readConsent())) return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event: nombre, ...parametros })
}
