"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Glow } from "@/components/glow"
import type { CSSProperties } from "react"

/* ========== AJUSTES ========== */
const FADE_TOP = 4 // % da altura da foto que se dissolve em cima
const FADE_BOTTOM = 6 // % da altura da foto que se dissolve em baixo
const GLOW_FADE_TOP = 12 // % da altura onde o brilho se dissolve em cima
/* ============================= */

const ease = (t: number) => t * t * t * (t * (6 * t - 15) + 10)

function buildFade(top: number, bottom: number, steps = 10) {
  const stops: string[] = []

  if (top > 0) {
    for (let i = 0; i <= steps; i++) {
      const t = i / steps

      stops.push(`rgba(0,0,0,${ease(t).toFixed(3)}) ${(top * t).toFixed(2)}%`)
    }
  } else {
    stops.push("rgba(0,0,0,1) 0%")
  }

  if (bottom > 0) {
    for (let i = 0; i <= steps; i++) {
      const t = i / steps

      stops.push(
        `rgba(0,0,0,${ease(1 - t).toFixed(3)}) ${(100 - bottom + bottom * t).toFixed(2)}%`
      )
    }
  } else {
    stops.push("rgba(0,0,0,1) 100%")
  }

  return `linear-gradient(to bottom, ${stops.join(", ")})`
}

const fadeMask = buildFade(FADE_TOP, FADE_BOTTOM)
const glowMask = buildFade(GLOW_FADE_TOP, 0)

export function ImageMotion() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="relative flex h-full flex-1 flex-col overflow-hidden xl:overflow-visible"
    >
      {/* Luz difusa (só abaixo do lg) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 xl:hidden"
        style={{
          maskImage: glowMask,
          WebkitMaskImage: glowMask,
        }}
      >
        <Glow className="inset-y-0 right-0 w-full" />
      </div>

      <Image
        src="/images/profile-image-gpt.png"
        alt="Freddy Menezes"
        width={1378}
        height={1141}
        priority
        sizes="(max-width: 1023px) 100vw, 50vw"
        className="block h-full w-full flex-1 mask-(--fade-mask) object-cover object-bottom [-webkit-mask-image:var(--fade-mask)] xl:object-contain"
        style={
          {
            "--fade-mask": fadeMask,
          } as CSSProperties
        }
      />
    </motion.div>
  )
}
