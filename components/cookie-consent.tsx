"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { CONSENT_CHANGE_EVENT } from "@/components/analytics-gate"
import {
  hasTrackingConsent,
  readConsent,
  writeConsent,
  type ConsentState,
} from "@/lib/consent"
import { borrarSegmentoDistribuidor } from "@/lib/tracking"
import {
  clearTrackingCookies,
  loadGtm,
  pushConsentDefault,
  pushConsentEvent,
  pushConsentUpdate,
} from "@/lib/gtm"

type Prefs = { analitica: boolean; marketing: boolean }

// Evento global para que el footer reabra el panel sin proveedor de contexto.
export const OPEN_COOKIE_PANEL_EVENT = "hto:open-cookie-panel"

export function openCookiePanel() {
  window.dispatchEvent(new Event(OPEN_COOKIE_PANEL_EVENT))
}

export function CookieConsent() {
  // Se evalúa en cliente tras montar para no romper la hidratación.
  const [ready, setReady] = useState(false)
  const [current, setCurrent] = useState<ConsentState | null>(null)
  const [showBanner, setShowBanner] = useState(false)
  const [showPanel, setShowPanel] = useState(false)
  const [prefs, setPrefs] = useState<Prefs>({ analitica: false, marketing: false })

  // Aplica el estado: empuja Consent Mode, carga GTM/Vercel si corresponde.
  const apply = useCallback((state: ConsentState) => {
    pushConsentUpdate(state)
    pushConsentEvent(state)
    if (hasTrackingConsent(state)) loadGtm()
  }, [])

  useEffect(() => {
    pushConsentDefault()
    const saved = readConsent()
    setCurrent(saved)
    if (saved) {
      apply(saved)
    } else {
      setShowBanner(true)
    }
    setReady(true)

    const open = () => {
      const s = readConsent()
      setPrefs({ analitica: !!s?.analitica, marketing: !!s?.marketing })
      setShowPanel(true)
    }
    window.addEventListener(OPEN_COOKIE_PANEL_EVENT, open)
    return () => window.removeEventListener(OPEN_COOKIE_PANEL_EVENT, open)
  }, [apply])

  function save(analitica: boolean, marketing: boolean) {
    const previous = readConsent()
    const next = writeConsent(analitica, marketing)
    setCurrent(next)
    setShowBanner(false)
    setShowPanel(false)

    const withdrew =
      (previous?.analitica && !analitica) || (previous?.marketing && !marketing)
    if (withdrew) {
      // Retiro de un consentimiento ya dado: borrar cookies, avisar y recargar.
      clearTrackingCookies()
      if (!analitica) borrarSegmentoDistribuidor()
      window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT))
      window.location.reload()
      return
    }
    apply(next)
    window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT))
  }

  if (!ready) return null

  return (
    <>
      {showBanner && !showPanel && (
        <CookieBanner
          onAccept={() => save(true, true)}
          onReject={() => save(false, false)}
          onConfigure={() => {
            setPrefs({ analitica: false, marketing: false })
            setShowPanel(true)
          }}
        />
      )}
      {showPanel && (
        <CookiePanel
          prefs={prefs}
          setPrefs={setPrefs}
          onSave={() => save(prefs.analitica, prefs.marketing)}
          onClose={() => setShowPanel(false)}
          hasDecision={!!current}
        />
      )}
    </>
  )
}

function CookieBanner({
  onAccept,
  onReject,
  onConfigure,
}: {
  onAccept: () => void
  onReject: () => void
  onConfigure: () => void
}) {
  return (
    <div
      role="dialog"
      aria-label="Preferencias de cookies"
      aria-modal="false"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-black/10 bg-[#f9f7f4] p-4 text-[#1a1a1a] shadow-[0_-8px_24px_rgba(0,0,0,0.12)] sm:p-5"
    >
      <div className="mx-auto max-w-4xl">
        <h2 className="text-base font-semibold">Usamos cookies</h2>
        <p className="mt-1 text-sm leading-relaxed text-[#1a1a1a]/80">
          Usamos cookies propias y de terceros para analizar el uso del sitio (analítica) y para
          mostrar publicidad relevante (marketing). Solo las activamos si las aceptas. Puedes
          cambiar tu decisión cuando quieras desde &quot;Configurar cookies&quot;, al pie de la
          página.{" "}
          <Link href="/cookies" className="font-medium text-[#045e2d] underline underline-offset-2">
            Más información
          </Link>
        </p>
        {/* Los tres botones comparten tamaño y peso visual. */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          <ConsentButton onClick={onAccept}>Aceptar todas</ConsentButton>
          <ConsentButton onClick={onReject}>Rechazar</ConsentButton>
          <ConsentButton onClick={onConfigure}>Configurar</ConsentButton>
        </div>
      </div>
    </div>
  )
}

function ConsentButton({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <Button
      type="button"
      onClick={onClick}
      variant="outline"
      className={cn(
        "h-11 min-h-[44px] w-full border-[#045e2d] px-2 text-xs font-semibold text-[#045e2d] hover:bg-[#045e2d]/10 sm:text-sm",
        "focus-visible:ring-2 focus-visible:ring-[#eb5d0b] focus-visible:ring-offset-2",
      )}
    >
      {children}
    </Button>
  )
}

function CookiePanel({
  prefs,
  setPrefs,
  onSave,
  onClose,
  hasDecision,
}: {
  prefs: Prefs
  setPrefs: (p: Prefs) => void
  onSave: () => void
  onClose: () => void
  hasDecision: boolean
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cookie-panel-title"
      onClose={onClose}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-y-auto overscroll-contain border-0 bg-black/40 p-4 backdrop:bg-transparent backdrop:overflow-hidden backdrop:overscroll-contain"
    >
      <div className="flex min-h-full items-end justify-center sm:items-center">
        <div className="w-full max-w-md rounded-xl bg-[#f9f7f4] p-5 text-[#1a1a1a] shadow-xl">
          <h1 id="cookie-panel-title" className="text-lg font-semibold">
            Configurar cookies
          </h1>
          <div className="mt-4 space-y-4">
          <Toggle
            id="cookie-analitica"
            label="Analítica"
            description="Nos ayuda a entender cómo se usa el sitio (Google Analytics)."
            checked={prefs.analitica}
            onChange={(v) => setPrefs({ ...prefs, analitica: v })}
            autoFocus
          />
          <Toggle
            id="cookie-marketing"
            label="Marketing"
            description="Permite medir y mostrar publicidad relevante (Meta Pixel)."
            checked={prefs.marketing}
            onChange={(v) => setPrefs({ ...prefs, marketing: v })}
          />
        </div>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-end">
          {hasDecision && (
            <Button
              type="button"
              variant="ghost"
              onClick={() => dialogRef.current?.close()}
              className="min-h-[44px]"
            >
              Cancelar
            </Button>
          )}
          <Button
            type="button"
            onClick={onSave}
            className="min-h-[44px] bg-[#045e2d] text-white hover:bg-[#045e2d]/90 focus-visible:ring-2 focus-visible:ring-[#eb5d0b]"
          >
            Guardar preferencias
          </Button>
          </div>
        </div>
      </div>
    </dialog>
  )
}

function Toggle({
  id,
  label,
  description,
  checked,
  onChange,
  autoFocus = false,
}: {
  id: string
  label: string
  description: string
  checked: boolean
  onChange: (v: boolean) => void
  autoFocus?: boolean
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <label htmlFor={id} className="font-medium">
          {label}
        </label>
        <p className="mt-0.5 text-sm text-[#1a1a1a]/70">{description}</p>
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        autoFocus={autoFocus}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative mt-0.5 h-7 w-12 shrink-0 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eb5d0b] focus-visible:ring-offset-2",
          checked ? "bg-[#045e2d]" : "bg-black/20",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 size-6 rounded-full bg-white shadow transition-transform",
            checked ? "translate-x-5" : "translate-x-0.5",
          )}
        />
      </button>
    </div>
  )
}
