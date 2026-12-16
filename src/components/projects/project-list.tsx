import { projects } from "@/data/projects"
import { ProjectCard } from "./project-card"

export function ProjectList() {
  return (
    <div className="flex flex-col items-center justify-stretch gap-6 md:flex-row md:items-stretch md:justify-center">
      {projects.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} />
      ))}
    </div>
  )
}
