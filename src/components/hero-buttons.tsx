import Link from "next/link"
import { FolderArrowDownIcon, EnvelopeIcon } from "@heroicons/react/24/solid"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"

export function HeroButtons() {
  const t = useTranslations("HeroButtons")

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
      <Button
        size="lg"
        className="group md:text-base"
        nativeButton={false}
        render={<Link href="#projects" />}
      >
        <FolderArrowDownIcon className="size-5" />
        {t("projects")}
      </Button>

      <Button
        size="lg"
        variant="outline"
        nativeButton={false}
        render={<Link href="#contact" />}
        className="shadow-none md:text-base"
      >
        <EnvelopeIcon className="size-5" />
        {t("contact")}
      </Button>
    </div>
  )
}
