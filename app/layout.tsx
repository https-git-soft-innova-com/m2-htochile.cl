import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { WhatsappButton } from "@/components/whatsapp-button"
import { CookieConsent } from "@/components/cookie-consent"
import { AnalyticsGate } from "@/components/analytics-gate"

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: {
    default: "HTO Chile | Mangueras Hidráulicas e Industriales — Prensas PRENSSO",
    template: "%s | HTO Chile",
  },
  description:
    "Mangueras hidráulicas, industriales y PVC. Prensas, cortadoras y maquinaria PRENSSO. Marcas Parker, Gates, Manuli. Cotización en 2 horas, despacho en 24 horas. Cobertura nacional Chile.",
  keywords: [
    "mangueras hidráulicas Chile",
    "mangueras industriales",
    "prensas hidráulicas PRENSSO",
    "cortadoras de mangueras",
    "conexiones hidráulicas",
    "Parker Chile",
    "Gates Chile",
    "mangueras minería",
    "mangueras PVC",
    "maquinaria hidráulica",
    "HTO Chile",
    "mangueras alta presión",
  ],
  authors: [{ name: "HTO Chile" }],
  creator: "HTO Chile",
  publisher: "HTO Chile",
  metadataBase: new URL("https://htochile.cl"),
  alternates: {
    canonical: "https://htochile.cl",
  },
  openGraph: {
    title: "HTO Chile | Mangueras Hidráulicas e Industriales",
    description:
      "Soluciones en mangueras hidráulicas, industriales y maquinaria PRENSSO para la industria chilena. +20 años de experiencia, cobertura nacional.",
    type: "website",
    locale: "es_CL",
    url: "https://htochile.cl",
    siteName: "HTO Chile",
    images: [
      {
        url: "/images/hero-hydraulic-1.jpg",
        width: 1200,
        height: 630,
        alt: "HTO Chile - Mangueras Hidráulicas e Industriales",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HTO Chile | Mangueras Hidráulicas e Industriales",
    description:
      "Mangueras hidráulicas, industriales y maquinaria PRENSSO. Cotización en 2 hrs, despacho en 24 hrs.",
    images: ["/images/hero-hydraulic-1.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "PENDING_SEARCH_CONSOLE_VERIFICATION",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <WhatsappButton />
        <CookieConsent />
        <AnalyticsGate />
      </body>
    </html>
  )
}
