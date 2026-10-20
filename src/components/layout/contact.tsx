import { SectionContainer } from "@/components/container"
import { SectionTitle } from "@/components/section-title"
import { useTranslations } from "next-intl"
import { Email } from "@/components/email"

export default function Contact({ id }: { id: string }) {
  const t = useTranslations("Contact")

  return (
    <SectionContainer id={id}>
      <SectionTitle>{t("title")}</SectionTitle>
      <Email />
    </SectionContainer>
  )
}
