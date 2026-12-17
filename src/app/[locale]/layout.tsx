import { hasLocale } from "next-intl"
import { getTranslations } from "next-intl/server"
import { NextIntlClientProvider } from "next-intl"
import { notFound } from "next/navigation"

import "./globals.css"
import Footer from "@/components/layout/footer"
import { ThemeProvider } from "@/components/theme-provider"
import { geistHeading, inter, fontMono } from "@/components/fonts"
import { cn } from "@/lib/utils"
import { routing } from "@/i18n/routing"

import type { Metadata } from "next"


const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()

  const t = await getTranslations({ locale, namespace: "Metadata" })

  return {
    metadataBase: new URL(siteUrl),
    title: t("title"),
    description: t("description"),
    authors: [{ name: "Freddy Menezes" }],
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}`])),
        "x-default": `/${routing.defaultLocale}`,
      },
    },
    openGraph: {
  type: "website",
  url: `/${locale}`,
  siteName: "Freddy Menezes",
  title: t("title"),
  description: t("description"),
  locale: locale === "pt" ? "pt_PT" : "en_US",
  images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: t("title") }],
},
twitter: {
  card: "summary_large_image",
  title: t("title"),
  description: t("description"),
  images: ["/images/og.jpg"],
},
  }
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ locale: string }>
}>) {
  const { locale } = await params

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={cn(
        "box-border antialiased motion-safe:scroll-smooth",
        fontMono.variable,
        "font-sans",
        inter.variable,
        geistHeading.variable
      )}
      data-scroll-behavior="smooth"
    >
      <body>
        <ThemeProvider>
          <NextIntlClientProvider>
            {children}
            <Footer />
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
