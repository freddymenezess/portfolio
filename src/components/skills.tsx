import {
  Item,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item"
import { cn } from "@/lib/utils"

type Skill = {
  label: string
  items: string[]
  highlight?: boolean
}

const skills: Skill[] = [
  {
    label: "Frontend",
    items: ["React", "Next.js", "TypeScript", "TailwindCSS", "shadcn/ui"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express", "Prisma", "PostgreSQL"],
  },
  {
    label: "Ferramentas",
    items: ["Vercel", "Firebase", "Supabase", "Git", "GitHub"],
  },
  {
    label: "Em aprendizagem",
    items: ["Segurança de aplicações"],
    highlight: true,
  },
]

export function Skills() {
  return (
    <ItemGroup>
      {skills.map(({ label, items, highlight }) => (
        <Item key={label} variant="list" role="listitem">
          <ItemTitle>{label}</ItemTitle>
          <ItemDescription
            className={cn(
              highlight && "group-data-[variant=list]/item:text-primary"
            )}
          >
            {items.join(", ")}
          </ItemDescription>
        </Item>
      ))}
    </ItemGroup>
  )
}
