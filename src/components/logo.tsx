"use client"

import { motion } from "framer-motion"

import { Link } from "@/i18n/navigation"
import { useTypingEffect } from "@/hooks/use-typing-effect"

export function Logo() {
  const { displayedText, isTyping } = useTypingEffect("<freddev/>")

  return (
    <Link
      href="/"
      aria-label="freddev"
      onClick={(e) => {
        e.preventDefault()
        window.scrollTo({ top: 0, behavior: "smooth" })
      }}
    >
      <span className="font-mono font-bold md:text-base lg:text-lg">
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
    </Link>
  )
}
