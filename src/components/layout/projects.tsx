import { SectionContainer } from "@/components/container"
import Title from "@/components/title"
import { ProjectList } from "@/components/projects/project-list"
import { useTranslations } from "next-intl"

export default function Projects({ id }: { id: string }) {
  const t = useTranslations("Projects")

  return (
    <SectionContainer id={id}>
      <Title>{t("title")}</Title>
      <ProjectList />
    </SectionContainer>
  )
}
