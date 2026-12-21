import type { Metadata } from "next"
import { AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { openCookiePanel } from "@/components/cookie-consent"

export const metadata: Metadata = {
  title: "Uso de cookies | HTO Chile",
  description: "Información sobre las cookies que usa el sitio de HTO Chile.",
  // Documento no validado legalmente: no indexar hasta su validación.
  robots: { index: false, follow: false },
}

const cookies = [
  {
    nombre: "hto_consent",
    proveedor: "HTO Chile",
    finalidad: "Guardar tu decisión de cookies",
    categoria: "Necesaria",
    duracion: "12 meses",
  },
  {
    nombre: "_ga y _ga_*",
    proveedor: "Google Analytics",
    finalidad: "Medir visitas y uso del sitio",
    categoria: "Analítica",
    duracion: "Hasta 2 años",
  },
  {
    nombre: "hto_segmento",
    proveedor: "HTO Chile",
    finalidad: "Identificar visitas del segmento distribuidores",
    categoria: "Analítica",
    duracion: "12 meses",
  },
  {
    nombre: "_fbp",
    proveedor: "Meta",
    finalidad: "Medir y mostrar publicidad",
    categoria: "Marketing",
    duracion: "3 meses",
  },
]

export default function CookiesPage() {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div
          role="note"
          className="flex gap-3 rounded-lg border-2 border-[#eb5d0b] bg-[#eb5d0b]/10 p-4 text-[#1a1a1a]"
        >
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-[#eb5d0b]" aria-hidden="true" />
          <p className="text-sm font-semibold leading-relaxed">
            Documento en revisión: este contenido es informativo y aún no ha sido validado
            legalmente por HTO Chile.
          </p>
        </div>

        <h1 className="mt-8 text-3xl font-bold tracking-tight text-[#1a1a1a] lg:text-4xl">
          Uso de cookies
        </h1>

        <p className="mt-4 leading-relaxed text-[#1a1a1a]/80">
          Las cookies son pequeños archivos que un sitio web guarda en tu navegador para recordar
          información sobre tu visita. Algunas son necesarias para el funcionamiento del sitio;
          otras nos permiten medir el uso del sitio o mostrar publicidad, solo si las aceptas.
        </p>

        <div className="mt-8 overflow-x-auto rounded-lg border border-black/10">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-[#045e2d] text-white">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Nombre</th>
                <th scope="col" className="px-4 py-3 font-semibold">Proveedor</th>
                <th scope="col" className="px-4 py-3 font-semibold">Finalidad</th>
                <th scope="col" className="px-4 py-3 font-semibold">Categoría</th>
                <th scope="col" className="px-4 py-3 font-semibold">Duración</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 bg-white">
              {cookies.map((c) => (
                <tr key={c.nombre}>
                  <td className="px-4 py-3 font-mono text-xs">{c.nombre}</td>
                  <td className="px-4 py-3">{c.proveedor}</td>
                  <td className="px-4 py-3">{c.finalidad}</td>
                  <td className="px-4 py-3">{c.categoria}</td>
                  <td className="px-4 py-3">{c.duracion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="mt-12 text-xl font-semibold text-[#1a1a1a]">Cómo cambiar tu decisión</h2>
        <p className="mt-3 leading-relaxed text-[#1a1a1a]/80">
          Puedes cambiar tus preferencias en cualquier momento. Al retirar un consentimiento, las
          cookies de analítica y marketing se eliminan en lo posible y la página se recarga.
        </p>
        <Button
          type="button"
          onClick={openCookiePanel}
          className="mt-5 min-h-[44px] bg-[#045e2d] text-white hover:bg-[#045e2d]/90"
        >
          Configurar cookies
        </Button>

        <p className="mt-12 border-t border-black/10 pt-6 text-sm text-[#1a1a1a]/70">
          La política de privacidad completa de HTO Chile está en elaboración.
        </p>
      </div>
    </section>
  )
}
