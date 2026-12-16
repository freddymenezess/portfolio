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
    githubUrl: "https://github.com/freddymenezess/portfolio",
    liveUrl: "https://freddevportfolio.vercel.app/",
  },
  {
    id: "farol",
    category: "Full Stack",
    tags: ["Next.js", "Prisma", "Supabase"],
    githubUrl: "https://github.com/freddymenezess/farol",
  },
]
