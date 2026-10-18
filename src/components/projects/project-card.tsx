"use client"

import { motion } from "framer-motion"
import { useTranslations } from "next-intl"

import { Card } from "@/components/ui/card"
import type { ProjectData } from "@/data/projects"
import { ProjectHeader } from "./project-header"
import { ProjectThumbnail } from "./project-thumbnail"
import { ProjectContent } from "./project-content"

interface ProjectCardProps {
  project: ProjectData
  index?: number
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const t = useTranslations("Projects")

  const title = t(`items.${project.id}.title`)
  const description = t(`items.${project.id}.description`)

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4 }}
      className="group/card h-full max-w-lg"
    >
      <Card className="flex h-full flex-col gap-0 overflow-hidden rounded-xl border-border/60 bg-linear-to-br from-primary/6 via-card to-card p-0 shadow-sm transition-[border-color,box-shadow] duration-300 group-hover/card:border-primary/40 group-hover/card:shadow-lg group-hover/card:shadow-primary/5">
        <ProjectHeader
          category={project.category}
          title={title}
          githubUrl={project.githubUrl}
          liveUrl={project.liveUrl}
        />

        <ProjectThumbnail title={title} image={project.image} />

        <ProjectContent
          title={title}
          description={description}
          tags={project.tags}
        />
      </Card>
    </motion.article>
  )
}
