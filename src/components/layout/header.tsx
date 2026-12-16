"use client"

import { useCallback, useRef, useState } from "react"
import { NavLinks } from "@/components/nav-links"
import { NavMenu } from "@/components/nav-menu"
import { MenuButton } from "@/components/menu-button"
import { PreferencesMenu } from "@/components/preferences-menu"
import { useOutsideClick } from "@/hooks/use-outside-click"
import { Logo } from "@/components/logo"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const headerRef = useRef<HTMLDivElement>(null)

  const closeMenu = useCallback(() => {
    setIsOpen(false)
  }, [])

  useOutsideClick(headerRef, closeMenu)

  return (
    <div
      ref={headerRef}
      className="sticky -top-px z-50 h-14 border-b border-border bg-background"
    >
      <header className="justify-between px-6 mx-auto flex h-14 max-w-350 items-center bg-transparent">
        <Logo />

        <NavLinks className="hidden md:flex" />

        <div className="flex items-center gap-3">
          <PreferencesMenu />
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
