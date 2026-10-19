import { CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface ProjectContentProps {
  title: string
  description: string
  tags: string[]
}

export function ProjectContent({
  title,
  description,
  tags,
}: ProjectContentProps) {
  return (
    <CardContent className="flex flex-1 flex-col p-5">
      <CardTitle className="md:text-lg text-base transition-colors duration-200 group-hover/card:text-primary lg:text-xl">
        {title}
      </CardTitle>

      <CardDescription className="flex-1 text-sm leading-relaxed md:text-base">
        {description}
      </CardDescription>

      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <Badge
            key={tag}
            variant="secondary"
            className="rounded-md border-border/70 px-2 py-0.5 font-mono text-[11px] font-normal text-muted-foreground md:text-sm"
          >
            {tag}
          </Badge>
        ))}
      </div>
    </CardContent>
  )
}
