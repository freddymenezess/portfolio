"use client"

import { useTranslations } from "next-intl"

import { motion } from "framer-motion"
import { SectionContainer } from "@/components/container"
import { SectionTitle } from "@/components/section-title"
import { Skills } from "@/components/skills"

export default function About({ id }: { id: string }) {
  const t = useTranslations("About")

  return (
    <SectionContainer id={id} className="overflow-x-clip">
      <SectionTitle>{t("title")}</SectionTitle>

      <div className="mx-auto flex flex-col gap-6 max-lg:max-w-150 lg:flex-row lg:justify-center">
        {/* Descrição — surge pela esquerda */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:grow-0 lg:basis-[50%]"
        >
          <p className="mb-2">{t("firstDescription")}</p>
          <p>{t("secDescription")}</p>
        </motion.div>

        {/* Skills — surge pela direita */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.7,
            delay: 0.15,
            ease: "easeOut",
          }}
          className="lg:shrink-0 lg:basis-[50%]"
        >
          <Skills />
        </motion.div>
      </div>
    </SectionContainer>
  )
}
