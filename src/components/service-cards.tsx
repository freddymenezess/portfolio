"use client"

import { useTranslations } from "next-intl"
import {
  CodeBracketIcon,
  ServerStackIcon,
  Square3Stack3DIcon,
} from "@heroicons/react/24/solid"
import { motion } from "framer-motion"

import { ServiceCard } from "@/components/ui/service-card"

const services = [
  { key: "frontend", icon: CodeBracketIcon },
  { key: "backend", icon: ServerStackIcon },
  { key: "fullstack", icon: Square3Stack3DIcon },
] as const

export function ServiceCards() {
  const t = useTranslations("Services")

  return (
    <div className="grid grid-cols-1 justify-items-center gap-6 lg:grid-cols-3">
      {services.map(({ key, icon: Icon }, index) => (
        <motion.div
          key={key}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.6,
            delay: index * 0.15,
            ease: "easeOut",
          }}
        >
          <ServiceCard
            icon={<Icon className="size-6" />}
            title={t(`items.${key}.title`)}
            description={t(`items.${key}.description`)}
          />
        </motion.div>
      ))}
    </div>
  )
}
