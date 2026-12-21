import { NextResponse } from "next/server"

const API_BASE = "http://161.35.5.30"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const key = searchParams.get("key")

  if (!key) {
    return NextResponse.json({ error: "Missing key" }, { status: 400 })
  }

  let res: Response
  try {
    res = await fetch(`${API_BASE}/api/docs/download?key=${encodeURIComponent(key)}`)
  } catch {
    return NextResponse.json({ error: "Download failed" }, { status: 502 })
  }

  const contentType = res.headers.get("Content-Type") || ""

  // Solo se entrega el archivo si el backend respondió OK con un PDF real.
  // Cualquier otra cosa devuelve error (nunca 200 con cuerpo vacío o HTML).
  if (!res.ok || !contentType.includes("application/pdf")) {
    const status = res.status === 404 ? 404 : 502
    return NextResponse.json({ error: "Document unavailable" }, { status })
  }

  const blob = await res.arrayBuffer()

  return new NextResponse(blob, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": res.headers.get("Content-Disposition") || `attachment; filename="document.pdf"`,
    },
  })
}
