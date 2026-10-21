import { SectionContainer } from "@/components/container"
import { SectionTitle } from "@/components/section-title"
import { ProjectList } from "@/components/projects/project-list"
import { useTranslations } from "next-intl"

export default function Projects({ id }: { id: string }) {
  const t = useTranslations("Projects")

  return (
    <SectionContainer id={id}>
      <SectionTitle>{t("title")}</SectionTitle>
      <ProjectList />
    </SectionContainer>
  )
}
