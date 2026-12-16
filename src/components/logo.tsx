"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Link } from "@/i18n/navigation"
import { useTypingEffect } from "@/hooks/use-typing-effect"

export function Logo({ className }: { className?: string }) {
  const fullText = "<freddev/>"
  const { displayedText, isTyping } = useTypingEffect(fullText)

  return (
    <div className="max-sm:col-span-2">
      <Link
        href="/"
        aria-label="freddev"
        onClick={(e) => {
          e.preventDefault()
          window.scrollTo({ top: 0, behavior: "smooth" })
        }}
      >
        <span
          className={cn("relative inline-grid font-mono font-bold", className)}
        >
          {/* Reserva a largura total desde o início */}
          <span className="invisible col-start-1 row-start-1">
            {fullText}
            <span className="ml-px">|</span>
          </span>

          {/* Texto animado */}
          <span className="col-start-1 row-start-1 whitespace-nowrap">
            {displayedText}
            {isTyping && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{
                  duration: 0.6,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
                className="ml-px lg:text-lg"
              >
                |
              </motion.span>
            )}
          </span>
        </span>
      </Link>
    </div>
  )
}
