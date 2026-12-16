import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  const t = useTranslations("NotFound")

  return (
    <main className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-6 py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 size-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl"
      />

      <div className="relative flex max-w-xl flex-col items-center text-center">
        <span
          aria-hidden
          className="bg-linear-to-b from-primary to-primary/5 bg-clip-text text-[8rem] leading-none font-bold text-transparent select-none sm:text-[11rem]"
        >
          404
        </span>

        <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">
          {t("title")}
        </h1>
        <p className="mt-3 text-muted-foreground">{t("message")}</p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button render={<Link href="/" />} nativeButton={false}>
            {t("back")}
          </Button>
          <Button
            render={<Link href="/#projetos" />}
            nativeButton={false}
            variant="outline"
          >
            {t("projects")}
          </Button>
        </div>
      </div>
    </main>
  )
}
