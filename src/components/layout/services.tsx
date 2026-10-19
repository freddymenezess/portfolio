import { useTranslations } from "next-intl"
import { SectionTitle } from "@/components/section-title"
import { ServiceCards } from "@/components/service-cards"
import { SectionContainer } from "@/components/container"
import { ServicesTimeline } from "@/components/service-timeline"

export default function Services({ id }: { id: string }) {
  const t = useTranslations("Services")

  return (
    <SectionContainer id={id}>
      <SectionTitle>{t("title")}</SectionTitle>
      <ServicesTimeline />
    </SectionContainer>
  )
}
