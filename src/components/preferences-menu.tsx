"use client"

import {
  Cog6ToothIcon,
  SunIcon,
  MoonIcon,
  ComputerDesktopIcon,
  LanguageIcon,
} from "@heroicons/react/24/outline"

import { useTheme } from "next-themes"
import { useLocale, useTranslations } from "next-intl"
import { usePathname, useRouter } from "@/i18n/navigation"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function PreferencesMenu() {
  const t = useTranslations("PreferencesMenu")
  const { setTheme, theme } = useTheme()
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  function changeLanguage(newLocale: "pt" | "en") {
    router.replace(pathname, { locale: newLocale })
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="flex size-10 items-center justify-center"
        aria-label={t("title")}
      >
        <Cog6ToothIcon className="size-6 lg:size-8" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{t("title")}</DropdownMenuLabel>
          <DropdownMenuSeparator />

          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <SunIcon className="mr-2 size-4" />
              {t("theme")}
            </DropdownMenuSubTrigger>

            <DropdownMenuSubContent>
              <DropdownMenuItem
                onClick={() => setTheme("light")}
                disabled={theme === "light"}
              >
                <SunIcon className="mr-2 size-4" />
                {t("light")}
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() => setTheme("dark")}
                disabled={theme === "dark"}
              >
                <MoonIcon className="mr-2 size-4" />
                {t("dark")}
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() => setTheme("system")}
                disabled={theme === "system"}
              >
                <ComputerDesktopIcon className="mr-2 size-4" />
                {t("system")}
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>

          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <LanguageIcon className="mr-2 size-4" />
              {t("language")}
            </DropdownMenuSubTrigger>

            <DropdownMenuSubContent>
              <DropdownMenuItem
                disabled={locale === "pt"}
                onClick={() => changeLanguage("pt")}
              >
                {t("portuguese")}
              </DropdownMenuItem>

              <DropdownMenuItem
                disabled={locale === "en"}
                onClick={() => changeLanguage("en")}
              >
                {t("english")}
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
