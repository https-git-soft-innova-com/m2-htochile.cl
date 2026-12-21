import { hasTrackingConsent, readConsent } from "@/lib/consent"

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[]
  }
}

// Cookie first-party que marca a las visitas del segmento distribuidores.
// Solo existe con consentimiento de analítica; se borra al retirarlo.
export const SEGMENTO_COOKIE = "hto_segmento"
const SEGMENTO_MAX_AGE_DAYS = 365 // 12 meses, igual que hto_consent

export function esSegmentoDistribuidor(): boolean {
  if (typeof document === "undefined") return false
  return document.cookie.split("; ").some((c) => c === `${SEGMENTO_COOKIE}=distribuidor`)
}

// Crea la cookie solo si hay consentimiento de analítica. Sin él, no hace nada.
export function marcarSegmentoDistribuidor() {
  if (!readConsent()?.analitica) return
  const maxAge = SEGMENTO_MAX_AGE_DAYS * 86400
  document.cookie = `${SEGMENTO_COOKIE}=distribuidor; path=/; max-age=${maxAge}; SameSite=Lax${
    location.protocol === "https:" ? "; Secure" : ""
  }`
}

export function borrarSegmentoDistribuidor() {
  document.cookie = `${SEGMENTO_COOKIE}=; path=/; max-age=0`
}

// Empuja un evento al dataLayer solo si el visitante aceptó analítica o marketing.
// Sin consentimiento no encola nada. Si existe hto_segmento, agrega segmento a todos los eventos.
export function trackEvent(nombre: string, parametros: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return
  if (!hasTrackingConsent(readConsent())) return
  window.dataLayer = window.dataLayer || []
  const segmento = esSegmentoDistribuidor() ? { segmento: "distribuidor" } : {}
  window.dataLayer.push({ event: nombre, ...parametros, ...segmento })
}
