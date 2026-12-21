import type { ConsentState } from "@/lib/consent"

export const GTM_ID = "GTM-NM2T3545"

type ConsentArgs = Record<string, "granted" | "denied">

function getDataLayer(): Record<string, unknown>[] {
  window.dataLayer = window.dataLayer || []
  return window.dataLayer
}

// Consent Mode: el estado por defecto es denied, antes de cualquier decisión.
// Se empuja una sola vez, antes de cargar GTM.
export function pushConsentDefault() {
  const w = window as Window & { __htoConsentDefault?: boolean }
  if (w.__htoConsentDefault) return
  w.__htoConsentDefault = true
  const args: ConsentArgs = {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  }
  gtagConsent("default", args)
}

// Consent Mode: actualiza el estado según la decisión del visitante.
export function pushConsentUpdate(state: Pick<ConsentState, "analitica" | "marketing">) {
  const a = state.analitica ? "granted" : "denied"
  const m = state.marketing ? "granted" : "denied"
  const args: ConsentArgs = {
    analytics_storage: a,
    ad_storage: m,
    ad_user_data: m,
    ad_personalization: m,
  }
  gtagConsent("update", args)
}

// Evento de decisión (no pasa por trackEvent: se envía al decidir).
export function pushConsentEvent(state: Pick<ConsentState, "analitica" | "marketing">) {
  getDataLayer().push({
    event: "consent_update",
    consent_analitica: state.analitica ? "granted" : "denied",
    consent_marketing: state.marketing ? "granted" : "denied",
  })
}

// Consent Mode exige que GTM reciba el objeto `arguments` de gtag(),
// por eso se usa el snippet estándar de gtag (function(){ dataLayer.push(arguments) }).
function gtagConsent(kind: "default" | "update", args: ConsentArgs) {
  const w = window as Window & { gtag?: (...a: unknown[]) => void }
  if (!w.gtag) {
    w.gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      getDataLayer().push(arguments as unknown as Record<string, unknown>)
    }
  }
  w.gtag("consent", kind, args)
}

let gtmInjected = false

// Inyecta GTM en el cliente. Solo se llama con analítica o marketing aceptados.
export function loadGtm() {
  if (gtmInjected || typeof document === "undefined") return
  gtmInjected = true
  getDataLayer().push({ "gtm.start": Date.now(), event: "gtm.js" })
  const s = document.createElement("script")
  s.async = true
  s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
  document.head.appendChild(s)
}

// Borra en lo posible las cookies de tracking (_ga, _ga_*, _fbp) para el host actual
// y sus dominios padres.
export function clearTrackingCookies() {
  const names = document.cookie
    .split(";")
    .map((c) => c.split("=")[0].trim())
    .filter((n) => n === "_ga" || n.startsWith("_ga_") || n === "_fbp" || n === "hto_segmento")
  const parts = window.location.hostname.split(".")
  const domains = [""]
  for (let i = 0; i < parts.length - 1; i++) domains.push("." + parts.slice(i).join("."))
  for (const name of names) {
    for (const d of domains) {
      document.cookie = `${name}=; path=/; max-age=0${d ? `; domain=${d}` : ""}`
    }
  }
}
