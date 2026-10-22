"use client"

import { useTranslations } from "next-intl"

export function FooterBottom() {
  const t = useTranslations("Footer")

  return (
    <div className="self-center mt-10 flex flex-col gap-3 border-t border-primary-foreground/15 pt-5 text-sm text-primary-foreground/70 sm:flex-row sm:items-center sm:justify-between">
      <p>
        © {new Date().getFullYear()} Freddy Menezes. {t("rightsReserved")}
      </p>
    </div>
  )
}
