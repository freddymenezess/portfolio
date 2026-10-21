import type { MetadataRoute } from "next"

import { routing } from "@/i18n/routing"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL!

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    ...Object.fromEntries(routing.locales.map((l) => [l, `${siteUrl}/${l}`])),
    "x-default": `${siteUrl}/${routing.defaultLocale}`,
  }

  return routing.locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 1,
    alternates: { languages },
  }))
}
