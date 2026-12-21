"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "motion/react"
import { X } from "lucide-react"
import { CONSENT_CHANGE_EVENT } from "@/components/analytics-gate"
import { readConsent } from "@/lib/consent"
import { whatsappUrl } from "@/lib/site-data"
import { marcarSegmentoDistribuidor, trackEvent } from "@/lib/tracking"

const SRC = "/images/hto-letone.jpeg"
const MENSAJE = "Hola HTO, vengo de la promoción de distribuidores"
const SESSION_KEY = "hto_modal_distribuidores_visto"

type MetodoCierre = "boton_x" | "click_fuera" | "escape"

// Muestra el modal una vez por sesión, después de que la persona responde el banner
// de cookies. Si ya había respondido en otra visita, espera a que la página cargue.
export function ImagePopupModal() {
  const [open, setOpen] = useState(false)
  const [visible, setVisible] = useState(false) // true cuando la animación de entrada terminó
  const inicioRef = useRef<number>(0)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  // Decide cuándo abrir: tras la decisión del banner, o al cargar si ya había decisión.
  useEffect(() => {
    let visto = false
    try {
      visto = !!sessionStorage.getItem(SESSION_KEY)
    } catch {
      // sin sessionStorage: se muestra igual
    }
    if (visto) return

    let timer: ReturnType<typeof setTimeout> | undefined
    // La marca de sesión se escribe al abrir, no antes, para que el doble montaje de React no lo bloquee.
    const abrir = () => {
      if (timer) return
      timer = setTimeout(() => {
        try {
          sessionStorage.setItem(SESSION_KEY, "1")
        } catch {
          // ignorar
        }
        triggerRef.current = document.activeElement as HTMLElement | null
        setOpen(true)
      }, 0)
    }

    const onConsent = () => abrir()

    if (readConsent()) {
      if (document.readyState === "complete") abrir()
      else window.addEventListener("load", abrir, { once: true })
    } else {
      window.addEventListener(CONSENT_CHANGE_EVENT, onConsent, { once: true })
    }

    return () => {
      window.removeEventListener("load", abrir)
      window.removeEventListener(CONSENT_CHANGE_EVENT, onConsent)
      if (timer) clearTimeout(timer)
    }
  }, [])

  const cerrar = useCallback(
    (metodo: MetodoCierre) => {
      const segundos = visible ? Math.floor((Date.now() - inicioRef.current) / 1000) : 0
      trackEvent("modal_distribuidores_cerrado", {
        metodo_cierre: metodo,
        segundos_visible: segundos,
      })
      setOpen(false)
    },
    [visible],
  )

  // Bloqueo de scroll, Escape y foco inicial en el botón cerrar.
  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") cerrar("escape")
    }
    window.addEventListener("keydown", onKey)
    closeBtnRef.current?.focus()
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = prevOverflow
      // Devuelve el foco a quien lo tenía antes de abrir.
      triggerRef.current?.focus?.()
    }
  }, [open, cerrar])

  const onAbrirAnimacion = () => {
    inicioRef.current = Date.now()
    setVisible(true)
  }

  const onClickImagen = () => {
    const segundos = Math.floor((Date.now() - inicioRef.current) / 1000)
    marcarSegmentoDistribuidor()
    trackEvent("wsp_distribuidores", { click_source: "modal_home", segundos_visible: segundos })
    window.open(whatsappUrl(MENSAJE), "_blank", "noopener,noreferrer")
    setOpen(false)
  }

  return (
    <AnimatePresence
      onExitComplete={() => {
        setVisible(false)
      }}
    >
      {open && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-black/60"
            onClick={() => cerrar("click_fuera")}
            aria-hidden="true"
          />
          <div className="pointer-events-none fixed inset-0 z-[61] flex items-center justify-center p-4">
            <motion.div
              key="popup"
              role="dialog"
              aria-modal="true"
              aria-label="Promoción para distribuidores"
              initial={{ y: "-100vh" }}
              animate={{ y: 0 }}
              exit={{ y: "-100vh" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              onAnimationComplete={onAbrirAnimacion}
              className="pointer-events-auto relative"
              onClick={(e) => {
                // Clic fuera de la imagen cierra; el contenedor cubre toda la pantalla.
                if (e.target === e.currentTarget) cerrar("click_fuera")
              }}
            >
              <button
                ref={closeBtnRef}
                type="button"
                aria-label="Cerrar"
                onClick={() => cerrar("boton_x")}
                className="absolute right-2 top-2 z-10 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <X className="size-8" strokeWidth={2.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onClickImagen}
                aria-label="Escribir a HTO por WhatsApp"
                className="block overflow-hidden rounded-2xl shadow-2xl"
              >
                <Image
                  src={SRC}
                  alt="Promoción para distribuidores de HTO Chile"
                  width={1080}
                  height={1350}
                  priority
                  className="block h-auto max-h-[85dvh] w-auto max-w-[min(90vw,28rem)]"
                  sizes="(max-width: 640px) 90vw, 448px"
                />
              </button>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
