"use client"

import { motion, type Variants } from "framer-motion"

import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

const line = (delay = 0): Variants => ({
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.6, delay, ease: "easeOut" },
  },
})

export function SectionTitle({
  children,
  className,
}: Readonly<{
  children: React.ReactNode
  className?: string
}>) {
  return (
    <motion.div
      className={cn("flex items-center gap-3", className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <motion.div
        className="h-px flex-1"
        variants={line()}
        style={{ transformOrigin: "left" }}
      >
        <Separator className="h-px bg-linear-to-r from-transparent via-primary/40 to-primary/40" />
      </motion.div>

      <h2 className="shrink-0 text-center font-mono text-2xl font-bold tracking-tight md:text-3xl">
        <span className="text-primary">{"{ "}</span>
        {children}
        <span className="text-primary">{" }"}</span>
      </h2>

      <motion.div
        className="h-px flex-1"
        variants={line(0.08)}
        style={{ transformOrigin: "right" }}
      >
        <Separator className="h-px bg-linear-to-l from-transparent via-primary/40 to-primary/40" />
      </motion.div>
    </motion.div>
  )
}
