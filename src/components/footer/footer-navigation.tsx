"use client"

import Link from "next/link"
import { useTranslations } from "next-intl"
import { links } from "@/components/nav-links"

export function FooterNavigation() {
  const t = useTranslations("NavLinks")

  return (
    <div className="flex flex-col gap-3">
      <h5 className="font-bold uppercase">{t("navigation")}</h5>

      <nav aria-label={t("navigation")} className="flex flex-col gap-3 md:gap-x-14">
        {links.map((link) => {

          return (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-primary-foreground hover:underline uppercase"
            >
              {t(link.key)}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
