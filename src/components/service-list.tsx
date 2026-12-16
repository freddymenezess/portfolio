"use client"

import { motion } from "framer-motion"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ComputerIcon,
  DatabaseIcon,
  Layers01Icon,
} from "@hugeicons/core-free-icons"
import { useTranslations } from "next-intl"

const keys = ["frontend", "backend", "fullstack"] as const

const icons: Record<(typeof keys)[number], typeof ComputerIcon> = {
  frontend: ComputerIcon,
  backend: DatabaseIcon,
  fullstack: Layers01Icon,
}

export function ServiceList() {
  const t = useTranslations("Services")

  return (
    <ul className="mx-auto max-w-2xl">
      {keys.map((key, index) => (
        <motion.li
          key={key}
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
          className="flex items-center gap-6 border-t border-primary/20 py-5"
        >
          <span
            aria-hidden="true"
            className="grid size-6 shrink-0 place-items-center text-primary self-start pt-2"
          >
            <HugeiconsIcon
              icon={icons[key]}
              size={28}
              color="currentColor"
              strokeWidth={1.5}
            />
          </span>
          <div>
            <h3 className="font-medium">
              {t(`items.${key}.title`)}
            </h3>
            <p className="mt-1 text-muted-foreground">
              {t(`items.${key}.description`)}
            </p>
          </div>
        </motion.li>
      ))}
    </ul>
  )
}
