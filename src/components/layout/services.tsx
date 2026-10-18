import { useTranslations } from "next-intl"
import Title from "@/components/title"
import { ServiceCards } from "@/components/service-cards"
import { SectionContainer } from "@/components/container"

export default function Services({ id }: { id: string }) {
  const t = useTranslations("Services")

  return (
    <SectionContainer id={id} section="secondary">
      <Title>{t("title")}</Title>
      <ServiceCards />
    </SectionContainer>
  )
}
