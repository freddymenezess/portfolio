"use client"
import { motion } from "framer-motion"
import { useTypingEffect } from "@/hooks/use-typing-effect"

export function Logo() {
  const { displayedText, isTyping } = useTypingEffect("<freddev/>")

  return (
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
  )
}
