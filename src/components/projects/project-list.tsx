import { projects } from "@/data/projects"
import { ProjectCard } from "./project-card"

export function ProjectList() {
  return (
    <div className="grid grid-cols-1 gap-6 justify-items-center lg:grid-cols-3">
      {projects.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} />
      ))}
    </div>
  )
}
