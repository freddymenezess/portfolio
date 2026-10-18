"use client"

import { Bars3BottomRightIcon, XMarkIcon } from "@heroicons/react/24/outline"

interface MenuButtonProps {
  isOpen: boolean
  onToggle: () => void
  className?: string
}

export function MenuButton({ isOpen, onToggle, className }: MenuButtonProps) {
  return (
    <button
      type="button"
      aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
      aria-expanded={isOpen}
      onClick={onToggle}
      className={`flex items-center justify-center ${className || ""}`}
    >
      {isOpen ? (
        <XMarkIcon className="size-6" />
      ) : (
        <Bars3BottomRightIcon className="size-6" />
      )}
    </button>
  )
}