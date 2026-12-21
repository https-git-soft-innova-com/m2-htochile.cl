import { blogPosts } from "@/lib/site-data"

// Artículos del blog (blog.htochile.cl) para la home. Solo lectura.
// Fuente: sitemap-posts.xml + metadatos Open Graph de cada artículo.
// Si el blog no responde, se mantiene la última lectura buena (memoria del proceso)
// y, si nunca hubo una, la lista fija de lib/site-data.ts.

const BLOG = "https://blog.htochile.cl"
const SITEMAP_INDEX = `${BLOG}/sitemap.xml`
const REVALIDATE_SECONDS = 600
const TIMEOUT_MS = 5000
const MAX_POSTS = 3

export type BlogCardData = {
  href: string
  title: string
  excerpt: string
  image: string
  dateLabel: string
  category?: string
}

let lastGood: BlogCardData[] | null = null

async function fetchText(url: string): Promise<string> {
  const res = await fetch(url, {
    next: { revalidate: REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status} en ${url}`)
  return res.text()
}

function decode(s: string): string {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
}

function meta(html: string, prop: string): string | undefined {
  const tag = html.match(new RegExp(`<meta[^>]+(?:property|name)="${prop}"[^>]*>`, "i"))?.[0]
  const content = tag?.match(/content="([^"]*)"/i)?.[1]
  return content ? decode(content) : undefined
}

// "2026-12-14T02:11:52.255Z" -> "14 dic 2026", formateado en UTC para coincidir con el blog.
function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("es-CL", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso))
}

async function readPost(url: string): Promise<{ publishedAt: number; card: BlogCardData } | null> {
  const html = await fetchText(url)
  const title = meta(html, "og:title")
  const publishedIso = meta(html, "article:published_time")
  const publishedAt = publishedIso ? Date.parse(publishedIso) : NaN
  if (!title || Number.isNaN(publishedAt)) return null

  const category = meta(html, "article:section")
  return {
    publishedAt,
    card: {
      href: url,
      title,
      excerpt: meta(html, "og:description") ?? "",
      image: meta(html, "og:image") ?? "/placeholder.svg",
      dateLabel: formatDate(publishedIso!),
      ...(category ? { category } : {}),
    },
  }
}

async function loadFromBlog(): Promise<BlogCardData[]> {
  const index = await fetchText(SITEMAP_INDEX)
  const postsSitemapUrl = index.match(/<loc>([^<]*sitemap-posts\.xml)<\/loc>/)?.[1]
  if (!postsSitemapUrl) throw new Error("sitemap-posts.xml no está en el índice")

  const sitemap = await fetchText(postsSitemapUrl)
  const urls = [...sitemap.matchAll(/<loc>(https:\/\/blog\.htochile\.cl\/posts\/[^<]+)<\/loc>/g)].map(
    (m) => m[1],
  )

  const results = await Promise.allSettled(urls.map(readPost))
  const posts = results
    .flatMap((r) => (r.status === "fulfilled" && r.value ? [r.value] : []))
    .sort((a, b) => b.publishedAt - a.publishedAt)
    .slice(0, MAX_POSTS)
    .map((p) => p.card)

  if (posts.length === 0) throw new Error("ningún artículo con metadatos válidos")
  return posts
}

// Lista fija de respaldo (lib/site-data.ts), en el mismo formato de tarjeta.
// Sin categoría: se muestra igual que las tarjetas del blog cuando no hay article:section.
function fallbackCards(): BlogCardData[] {
  return blogPosts.slice(0, MAX_POSTS).map((p) => ({
    href: `${BLOG}/posts/${p.slug}`,
    title: p.title,
    excerpt: p.excerpt,
    image: p.image,
    dateLabel: p.date,
  }))
}

export async function getLatestBlogPosts(): Promise<BlogCardData[]> {
  try {
    const fresh = await loadFromBlog()
    lastGood = fresh
    return fresh
  } catch (err) {
    console.error("[blog-feed] no se pudo leer el blog:", err)
    return lastGood ?? fallbackCards()
  }
}
