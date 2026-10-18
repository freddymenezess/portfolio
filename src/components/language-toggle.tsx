"use client"

import { Languages } from "lucide-react"
import { useLocale } from "next-intl"
import { usePathname, useRouter } from "@/i18n/navigation"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function LanguageToggle() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  function changeLanguage(newLocale: "pt" | "en") {
    if (newLocale === locale) return

    router.replace(pathname, { locale: newLocale })
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Escolher idioma"
        className="inline-flex h-10 w-10 items-center justify-center rounded-md border-none bg-transparent shadow-none"
      >
        <Languages className="h-[1.2rem] w-[1.2rem]" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <DropdownMenuItem
          disabled={locale === "pt"}
          onClick={() => changeLanguage("pt")}
        >
          Português
        </DropdownMenuItem>

        <DropdownMenuItem
          disabled={locale === "en"}
          onClick={() => changeLanguage("en")}
        >
          English
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}