import { Container } from "@/components/container"
import { HeroButtons } from "@/components/hero-buttons"
import { ImageMotion } from "@/components/image-motion"
import { useTranslations } from "next-intl"

export default function Banner({ id, className }: { id: string, className?: string }) {
  const t = useTranslations("Banner")

  return (
    <Container
      id={id}
      className={`flex flex-1 flex-col items-center justify-between gap-6 pt-2 md:pt-6 lg:flex-row ${className || ""}`}
    >
      {/* Conteúdo textual */}
      <div className="flex flex-col items-center gap-3 text-center lg:grow-0 lg:basis-[50%] lg:items-start md:gap-6 lg:text-start">
        <p className="text-sm">
          {t("p")} {"\u{1F44B}"}
        </p>

        <h1 className="group text-6xl font-extrabold md:text-8xl">
          <span className="text-primary">Fullstack</span>
          <br />
          Developer
        </h1>

        <p className="text-muted-foreground max-lg:max-w-md md:text-lg">
          {t("description")}
        </p>

        <HeroButtons />
      </div>

      {/* Ocupa o espaço restante */}
      <div className="flex flex-1 items-center justify-center lg:grow-0 lg:basis-[50%] lg:justify-end">
        <ImageMotion />
      </div>
    </Container>
  )
}
