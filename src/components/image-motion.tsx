"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function ImageMotion() {
  const morphShape = "40% 60% 55% 45% / 45% 55% 45% 55%"

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.8,
        delay: 0.25,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="shrink-0 p-6.5"
    >
      <div className="relative size-60 sm:size-72 md:size-104">
        {/* Outer ring */}
        <motion.div
          animate={{
            borderRadius: [
              morphShape,
              "55% 45% 40% 60% / 55% 45% 55% 45%",
              morphShape,
            ],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -inset-3.5 border border-primary/60"
        />

        {/* Primary ring */}
        <motion.div
          animate={{
            borderRadius: [
              morphShape,
              "55% 45% 40% 60% / 55% 45% 55% 45%",
              morphShape,
            ],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -inset-5 border border-primary/60"
        />

        {/* Amber ring */}
        <motion.div
          animate={{
            borderRadius: [
              morphShape,
              "55% 45% 40% 60% / 55% 45% 55% 45%",
              morphShape,
            ],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -inset-6.5 border border-primary/35"
        />

        {/* Image */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
          animate={{ borderRadius: morphShape }}
          className="absolute inset-0 overflow-hidden border border-primary/80"
        >
          <Image
            src="/images/profile-image-gpt.png"
            alt="Profile"
            fill
            sizes="(max-width: 640px) 240px, (max-width: 768px) 288px, 320px"
            priority
            className="object-cover"
          />
        </motion.div>

        {/* Floating badge */}
        <motion.div
          animate={{ y: [0, -7, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-5 bottom-4 flex items-center gap-2 rounded-lg border border-primary/20 bg-linear-to-br from-card/80 via-background/60 to-primary/10 px-3 py-2 text-xs font-medium text-card-foreground shadow-lg shadow-primary/5 backdrop-blur-xl"
        >
          <span className="font-mono font-semibold text-primary">{"</>"}</span>
          Full Stack
        </motion.div>
      </div>
    </motion.div>
  )
}
