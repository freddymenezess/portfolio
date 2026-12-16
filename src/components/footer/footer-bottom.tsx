"use client"

import { useTranslations } from "next-intl"

export function FooterBottom() {
  const t = useTranslations("Footer")

  return (
    <div className="self-center mt-10 flex flex-col gap-3 pt-5 text-sm text-primary-foreground sm:flex-row sm:items-center sm:justify-between">
      <p>
        © {new Date().getFullYear()} Freddy Menezes. {t("rightsReserved")}
      </p>
    </div>
  )
}
