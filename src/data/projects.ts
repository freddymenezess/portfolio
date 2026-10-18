export interface ProjectData {
  id: string
  category: string
  tags: string[]
  githubUrl?: string
  liveUrl?: string
  image?: string
}

export const projects: ProjectData[] = [
  {
    id: "portfolio",
    category: "Frontend",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/teu-utilizador/portfolio",
    liveUrl: "https://teu-portfolio.com",
  },
  {
    id: "dashboard",
    category: "Full Stack",
    tags: ["React", "TypeScript", "API"],
  },
  {
    id: "landing-page",
    category: "Web Design",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
  },
]
