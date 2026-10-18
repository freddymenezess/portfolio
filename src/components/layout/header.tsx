"use client"

import { useCallback, useRef, useState } from "react"
import { motion } from "framer-motion"
import { NavLinks } from "@/components/nav-links"
import { NavMenu } from "@/components/nav-menu"
import { MenuButton } from "@/components/menu-button"
import { PreferencesMenu } from "@/components/preferences-menu"
import { Separator } from "@/components/ui/separator"
import { useTypingEffect } from "@/hooks/use-typing-effect"
import { useScrollState } from "@/hooks/use-scroll-state"
import { useOutsideClick } from "@/hooks/use-outside-click"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const headerRef = useRef<HTMLDivElement>(null)

  const { displayedText, isTyping } = useTypingEffect("freddev")

  const closeMenu = useCallback(() => {
    setIsOpen(false)
  }, [])

  const isScrolled = useScrollState(closeMenu)

  useOutsideClick(headerRef, closeMenu)

  return (
    <div
      ref={headerRef}
      className={`sticky -top-px z-50 h-14 bg-transparent ${
        isScrolled ? "border-b border-border/50 backdrop-blur-xl" : ""
      }`}
    >
      <header className="mx-auto flex h-14 max-w-7xl items-center justify-between bg-transparent px-6 transition-colors duration-300">
        <span className="font-mono font-bold">
          {displayedText}

          {isTyping && (
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                repeatType: "reverse",
              }}
              className="ml-px"
            >
              |
            </motion.span>
          )}
        </span>

        <NavLinks className="hidden md:flex" />

        <div className="flex items-center gap-3">
          <PreferencesMenu />
          <Separator orientation="vertical" className="md:hidden" />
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
