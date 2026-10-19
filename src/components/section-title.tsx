"use client"

import { motion } from "framer-motion"

import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

export function SectionTitle({
  children,
  className,
}: Readonly<{
  children: React.ReactNode
  className?: string
}>) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <motion.div
        className="h-px flex-1"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{ transformOrigin: "left" }}
      >
        <Separator className="h-px bg-linear-to-r from-transparent via-primary/40 to-primary/40" />
      </motion.div>

      <h2 className="font-mono shrink-0 text-center text-2xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
        <span className="text-primary">{"{ "}</span>
        {children}
        <span className="text-primary">{" }"}</span>
      </h2>

      <motion.div
        className="h-px flex-1"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
        style={{ transformOrigin: "right" }}
      >
        <Separator className="h-px bg-linear-to-l from-transparent via-primary/40 to-primary/40" />
      </motion.div>
    </div>
  )
}
