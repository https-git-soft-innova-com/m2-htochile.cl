export const DOC_DOWNLOAD_ERROR =
  "No pudimos descargar la ficha. Escríbenos por WhatsApp y te la enviamos."

// Verifica con GET (no HEAD: el proxy solo entrega el archivo con GET) que el
// documento existe y es un PDF real antes de abrirlo. Devuelve true solo si es válido.
export async function verifyDocDownload(key: string): Promise<boolean> {
  try {
    const res = await fetch(`/api/docs/download?key=${encodeURIComponent(key)}`)
    if (!res.ok) return false
    const type = res.headers.get("Content-Type") || ""
    if (!type.includes("application/pdf")) return false
    const bytes = new Uint8Array(await res.arrayBuffer())
    // Firma de cualquier PDF: "%PDF"
    return bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46
  } catch {
    return false
  }
}

// Abre el PDF en una pestaña nueva solo después de verificarlo.
// Devuelve true si se abrió; false si la descarga falló.
export async function openDocIfValid(key: string): Promise<boolean> {
  const ok = await verifyDocDownload(key)
  if (!ok) return false
  window.open(`/api/docs/download?key=${encodeURIComponent(key)}`, "_blank")
  return true
}
