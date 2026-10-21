"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Glow } from "@/components/glow"
import type { CSSProperties } from "react"

/* ========== AJUSTES ========== */
const RING_WIDTH = 68 // tamanho dos contornos, em % da largura
const RING_STEP = 0.06 // distância entre contornos. Menor = mais juntos
const FADE_TOP = 4 // % da altura da foto que se dissolve em cima
const FADE_BOTTOM = 6 // % da altura da foto que se dissolve em baixo
const GLOW_FADE_TOP = 12 // % da altura onde o brilho se dissolve em cima
/* ============================= */

const RING_TOP = RING_WIDTH * RING_STEP + 2

// Curva suave: começa e termina sem "degrau", o que esconde a linha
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
  const morphShape = [
    "48% 52% 55% 45% / 45% 45% 55% 55%",
    "55% 45% 45% 55% / 50% 55% 45% 50%",
    "48% 52% 55% 45% / 45% 45% 55% 55%",
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="relative flex h-full flex-1 flex-col overflow-hidden lg:overflow-visible"
    >
      {/* Luz difusa (só abaixo do lg) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{ maskImage: glowMask, WebkitMaskImage: glowMask }}
      >
        <Glow className="inset-y-0 right-0 w-full" />
      </div>

      {/* Contornos animados da cabeça */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0"
        style={{ paddingTop: `${RING_TOP}%` }}
      >
        <div
          className="relative mx-auto aspect-square"
          style={{ width: `${RING_WIDTH}%` }}
        >
          {([0, 1, 2] as const).map((ring, index) => (
            <motion.div
              key={ring}
              animate={{ borderRadius: morphShape }}
              transition={{
                duration: 8 + index * 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 border border-primary/50"
              style={{ scale: 1 + index * RING_STEP }}
            />
          ))}
        </div>
      </div>

      {/* Fotografia */}
      <Image
        src="/images/profile-image-gpt.png"
        alt="Freddy Menezes"
        width={1378}
        height={1141}
        priority
        sizes="(max-width: 1023px) 100vw, 50vw"
        className="lg: relative z-10 block h-full w-full flex-1 [mask-image:var(--fade-mask)] object-contain object-cover [-webkit-mask-image:var(--fade-mask)] lg:[mask-image:none] lg:[-webkit-mask-image:none]"
        style={{ "--fade-mask": fadeMask } as CSSProperties}
      />

      {/* Identificação */}
      {/* <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-2 bottom-4 z-20 rounded-lg border border-primary/20 bg-background/80 px-3 py-2 text-xs font-medium shadow-lg backdrop-blur-xl sm:right-4"
      >
        <span className="font-mono font-semibold text-primary">{"</>"}</span>{" "}
        Full Stack
      </motion.div> */}
    </motion.div>
  )
}
