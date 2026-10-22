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
        "flex flex-col items-stretch gap-6 bg-sidebar py-6 text-sidebar-foreground md:flex-row md:bg-transparent",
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
            className="group text-center text-sm font-semibold text-sidebar-foreground"
          >
            <span
              className={cn(
                "inline-block border-b-2 border-transparent px-4 py-1 transition-all duration-300 ease-in-out group-hover:text-sidebar-primary lg:text-base",
                isActive && "border-b-primary text-sidebar-primary"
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
