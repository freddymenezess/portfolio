"use client"

import { useTranslations } from "next-intl"
import { motion } from "framer-motion"

const keys = ["frontend", "backend", "fullstack"] as const

export function ServicesTimeline() {
  const t = useTranslations("Services")

  return (
    <ol className="relative mx-auto max-w-lg border-l border-primary/20 max-[512px]:ml-2">
      {keys.map((key, index) => (
        <motion.li
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.7,
            delay: index * 0.15,
            ease: "easeOut",
          }}
          whileHover={{ y: -4 }}
          key={key}
          className="group relative pb-10 pl-6 last:pb-0"
        >
          <span className="absolute top-1.5 left-[-6px] size-3 rounded-full border-2 border-primary bg-background group-hover:bg-primary" />
          <h3 className="group-hover:text-primary text-base font-medium md:text-lg lg:text-xl">
            {t(`items.${key}.title`)}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground md:text-base lg:text-lg">
            {t(`items.${key}.description`)}
          </p>
        </motion.li>
      ))}
    </ol>
  )
}
