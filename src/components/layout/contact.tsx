import { SectionContainer } from "@/components/container"
import { SectionTitle } from "@/components/section-title"
import { useTranslations } from "next-intl"
import { EmailForm } from "@/components/email-form"

export default function Contact({ id }: { id: string }) {
  const t = useTranslations("Contact")

  return (
    <SectionContainer id={id} section="secondary">
      <SectionTitle>{t("title")}</SectionTitle>
      <EmailForm />
    </SectionContainer>
  )
}
