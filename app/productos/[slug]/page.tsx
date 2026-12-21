import type { Metadata } from "next"
import { products } from "@/lib/site-data"
import { ProductDetail } from "./product-detail"

type ProductPageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = products.find((item) => item.slug === slug)

  if (!product) {
    return { title: { absolute: "Producto no encontrado | HTO Chile" } }
  }

  const title = `${product.name} | HTO Chile`

  return {
    title: { absolute: title },
    description: product.short,
    openGraph: {
      title,
      description: product.short,
      images: [{ url: product.image, alt: product.name }],
    },
  }
}

export default function ProductoPage() {
  return <ProductDetail />
}
