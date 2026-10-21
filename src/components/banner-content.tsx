import { HeroButtons } from "@/components/hero-buttons"
import { useTranslations } from "next-intl"

export function BannerContent() {
  const t = useTranslations("Banner")

  return (
    <div className="flex flex-col items-center gap-3 px-6 pt-2 lg:pt-6 text-center md:gap-6 xl:grow-0 xl:items-start xl:self-center xl:text-start">
      <p className="text-sm">
        {t("p")} {"\u{1F44B}"}
      </p>
      <h1 className="group text-6xl font-extrabold md:text-8xl">
        <span className="text-primary">Fullstack</span>
        <br />
        Developer
      </h1>
      <p className="max-w-122.5 text-muted-foreground md:text-lg">
        {t("description")}
      </p>
      <HeroButtons />
    </div>
  )
}
