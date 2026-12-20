// Estado de consentimiento de cookies (Ley 21.719).
// Cookie first-party `hto_consent` + copia en localStorage. Dura 12 meses.

export const CONSENT_COOKIE = "hto_consent"
export const CONSENT_VERSION = 1
export const CONSENT_MAX_AGE_DAYS = 365

export type ConsentState = {
  analitica: boolean
  marketing: boolean
  fecha: string // ISO
  version: number
}

export function readConsent(): ConsentState | null {
  if (typeof document === "undefined") return null
  let raw: string | null = null
  const match = document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${CONSENT_COOKIE}=`))
  if (match) raw = decodeURIComponent(match.slice(CONSENT_COOKIE.length + 1))
  if (!raw) {
    try {
      raw = window.localStorage.getItem(CONSENT_COOKIE)
    } catch {
      raw = null
    }
  }
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as ConsentState
    if (parsed.version !== CONSENT_VERSION) return null
    // Vencido (12 meses): se trata como sin decisión y el banner vuelve.
    const ageMs = Date.now() - new Date(parsed.fecha).getTime()
    if (Number.isNaN(ageMs) || ageMs > CONSENT_MAX_AGE_DAYS * 86400_000) return null
    return parsed
  } catch {
    return null
  }
}

export function writeConsent(analitica: boolean, marketing: boolean): ConsentState {
  const state: ConsentState = {
    analitica,
    marketing,
    fecha: new Date().toISOString(),
    version: CONSENT_VERSION,
  }
  const json = JSON.stringify(state)
  const maxAge = CONSENT_MAX_AGE_DAYS * 86400
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(json)}; path=/; max-age=${maxAge}; SameSite=Lax${
    location.protocol === "https:" ? "; Secure" : ""
  }`
  try {
    window.localStorage.setItem(CONSENT_COOKIE, json)
  } catch {
    // localStorage no disponible: la cookie basta.
  }
  return state
}

export function hasTrackingConsent(c: ConsentState | null) {
  return !!c && (c.analitica || c.marketing)
}
