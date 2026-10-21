// components/tech-stack.tsx
import Image from "next/image"
import { useTranslations } from "next-intl"

import { cn } from "@/lib/utils"

const technologies = [
  { name: "Next.js", icon: "/assets/nextjs.svg", invertOnDark: true },
  { name: "Express", icon: "/assets/express.svg", invertOnDark: true },
  { name: "PostgreSQL", icon: "/assets/postgresql.svg", invertOnDark: true },
]

export function TechStack() {
  const t = useTranslations("Banner")

  return (
    <ul
      aria-label={t("stack")}
      className="py-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 lg:justify-start"
    >
      {technologies.map(({ name, icon, invertOnDark }) => (
        <li
          key={name}
          className="flex items-center gap-2 text-sm text-muted-foreground"
        >
          <Image
            src={icon}
            alt=""
            width={20}
            height={20}
            className={cn("size-5", invertOnDark && "dark:invert")}
          />
          {name}
        </li>
      ))}
    </ul>
  )
}
