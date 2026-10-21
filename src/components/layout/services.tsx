import { useTranslations } from "next-intl"
import { SectionTitle } from "@/components/section-title"
import { SectionContainer } from "@/components/container"
import { ServicesTimeline } from "@/components/service-timeline"

export default function Services({ id }: { id: string }) {
  const t = useTranslations("Services")

  return (
    <SectionContainer id={id} section="secondary">
      <SectionTitle>{t("title")}</SectionTitle>
      <ServicesTimeline />
    </SectionContainer>
  )
}
