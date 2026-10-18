import { useTranslations } from "next-intl"
import Title from "@/components/title"
import { ServiceCards } from "@/components/service-cards"

export default function Services({ id }: { id: string }) {
  const t = useTranslations("Services")

  return (
    <section id={id} className="min-h-svh flex items-center justify-center relative isolate overflow-hidden bg-section-background/60 py-16 px-6">
      {/* Transição superior */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-32 bg-linear-to-b from-background via-section-background/60 to-transparent"
      />

      {/* Brilho subtil no fundo da secção */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-40 bg-linear-to-t from-primary/4 to-transparent"
      />

      {/* Transição inferior */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-32 bg-linear-to-t from-background via-background/10 to-transparent"
      />

      <div className="relative z-10 flex flex-col gap-16 lg:gap-32 basis-7xl grow-0">
        <Title>{t("title")}</Title>
        <ServiceCards />
      </div>
    </section>
  )
}
