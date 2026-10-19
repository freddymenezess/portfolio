import { useTranslations } from "next-intl"

const keys = ["frontend", "backend", "fullstack"] as const

export function ServicesTimeline() {
  const t = useTranslations("Services")

  return (
    <ol className="relative pl-2 border-l border-primary/20 max-w-lg mx-auto">
      {keys.map((key) => (
        <li key={key} className="relative pb-10 pl-8 last:pb-0">
          <span className="absolute top-1.5 left-[-14px] size-3 rounded-full border-2 border-primary bg-background" />
          <h3 className="text-base font-medium md:text-lg lg:text-xl">
            {t(`items.${key}.title`)}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground md:text-base lg:text-lg">
            {t(`items.${key}.description`)}
          </p>
        </li>
      ))}
    </ol>
  )
}
