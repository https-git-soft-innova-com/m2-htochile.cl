import { HomeHero } from "@/components/home/home-hero"
import { HomeBenefits } from "@/components/home/home-benefits"
import { BrandsMarquee } from "@/components/home/brands-marquee"
import { HomeIndustries } from "@/components/home/home-industries"
import { HomeTransition } from "@/components/home/home-transition"
import { HomeProducts } from "@/components/home/home-products"
import { HomeTeam } from "@/components/home/home-team"
import { HomeDocCenter } from "@/components/home/home-doc-center"
import { HomeBlog } from "@/components/home/home-blog"
import { FinalCta } from "@/components/final-cta"
import { ContactSection } from "@/components/contact-section"
import { ImagePopupModal } from "@/components/image-popup-modal"

// Revalida cada 10 min para que los artículos nuevos del blog aparezcan sin deploy.
export const revalidate = 600

export default function HomePage() {
  return (
    <>
      <ImagePopupModal />
      <HomeHero />
      <BrandsMarquee />
      <HomeBenefits />
      <HomeIndustries />
      <HomeTransition />
      <HomeProducts />
      <HomeTeam />
      <HomeDocCenter />
      <HomeBlog />
      <FinalCta />
      <ContactSection />
    </>
  )
}
