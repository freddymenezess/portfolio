"use client"

import Link from "next/link"
import { useTranslations } from "next-intl"

import { cn } from "@/lib/utils"
import { useActiveSection } from "@/hooks/use-active-section"

export const links = [
  { href: "#home", key: "home" },
  { href: "#about", key: "about" },
  { href: "#services", key: "services" },
  { href: "#projects", key: "projects" },
  { href: "#contact", key: "contact" },
]

const ids = links.map((link) => link.href.slice(1))

export function NavLinks({ className }: { className?: string }) {
  const t = useTranslations("NavLinks")
  const active = useActiveSection(ids)

  return (
    <nav
      className={cn(
        "flex flex-col items-stretch gap-4 bg-sidebar py-6 text-sidebar-foreground md:flex-row md:self-stretch md:bg-transparent md:py-0",
        className
      )}
    >
      {links.map((link) => {
        const isActive = active === link.href.slice(1)

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "location" : undefined}
            className={cn(
              "group flex h-full flex-col justify-center border-b-2 border-transparent text-center text-sm font-semibold text-sidebar-foreground xl:hover:border-b-primary/40",
              isActive && "md:border-b-primary"
            )}
          >
            <span
              className={cn(
                "inline-block px-4 py-1 transition-all duration-300 ease-in-out group-hover:text-sidebar-primary",
                isActive && "text-sidebar-primary"
              )}
            >
              {t(link.key)}
            </span>
          </Link>
        )
      })}
    </nav>
  )
}
