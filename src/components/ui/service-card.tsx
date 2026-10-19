"use client"

import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface CardServiceProps {
  icon?: ReactNode
  title?: string
  description?: string
}

export function ServiceCard({
  icon,
  title = "Serviço",
  description = "Descrição do serviço oferecido.",
}: CardServiceProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="h-full"
    >
      <Card className="group relative isolate h-full max-w-lg cursor-pointer gap-0 overflow-hidden rounded-xl border border-border/60 bg-linear-to-br from-primary/6 via-card to-card p-6 backdrop-blur-xl transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/6">
        {/* Brilho subtil no canto superior */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 -z-10 size-40 rounded-full bg-primary/8 blur-3xl transition-opacity duration-300 group-hover:bg-primary/13"
        />

        {/* Ícone */}
        {icon && (
          <div className="mb-5 flex size-9 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary/15">
            {icon}
          </div>
        )}

        {/* Título */}
        <h3 className="mb-2 text-base font-semibold text-card-foreground transition-colors duration-200 group-hover:text-primary md:text-lg lg:text-xl">
          {title}
        </h3>

        {/* Descrição */}
        <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
          {description}
        </p>
      </Card>
    </motion.div>
  )
}
