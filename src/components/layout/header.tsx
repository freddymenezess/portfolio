"use client"

import { cn } from "@/lib/utils"
import { useCallback, useRef, useState } from "react"
import { NavLinks } from "@/components/nav-links"
import { NavMenu } from "@/components/nav-menu"
import { MenuButton } from "@/components/menu-button"
import { PreferencesMenu } from "@/components/preferences-menu"
import { Separator } from "@/components/ui/separator"
import { useScrollState } from "@/hooks/use-scroll-state"
import { useOutsideClick } from "@/hooks/use-outside-click"
import { Logo } from "@/components/logo"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const headerRef = useRef<HTMLDivElement>(null)

  const closeMenu = useCallback(() => {
    setIsOpen(false)
  }, [])

  const isScrolled = useScrollState(closeMenu)

  useOutsideClick(headerRef, closeMenu)

  return (
    <div
      ref={headerRef}
      className={cn("sticky -top-px z-50 h-14 bg-transparent",
        isScrolled && "bg-background/70 border-b border-border backdrop-blur-xl"
      )}
    >
      <header className="mx-auto flex h-14 max-w-350 items-center justify-between bg-transparent px-6 transition-colors duration-300 md:text-base lg:text-lg">
        <Logo />

        <NavLinks className="hidden md:flex" />

        <div className="flex items-center gap-3">
          <PreferencesMenu />
          <Separator orientation="vertical" className="bg-border md:hidden" />
          <MenuButton
            isOpen={isOpen}
            onToggle={() => setIsOpen((open) => !open)}
            className="md:hidden"
          />
        </div>
      </header>

      <NavMenu isOpen={isOpen} onClose={closeMenu} />
    </div>
  )
}
