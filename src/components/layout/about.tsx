import { SectionContainer } from "@/components/container"
import { SectionTitle } from "@/components/section-title"
import { useTranslations } from "next-intl"
import { Skills } from "@/components/skills"

export default function About({ id }: { id: string }) {
  const t = useTranslations("About")

  return (
    <SectionContainer id={id} section="secondary">
      <SectionTitle>{t("title")}</SectionTitle>
      <div className="mx-auto flex flex-col gap-12 max-lg:max-w-150 lg:flex-row">
        <div className="text-sm lg:shrink-0 lg:grow-0 lg:basis-[50%] lg:text-lg">
          <p className="mb-2">{t("firstDescription")}</p>
          <p>{t("secDescription")}</p>
        </div>
        <Skills />
      </div>
    </SectionContainer>
  )
}
