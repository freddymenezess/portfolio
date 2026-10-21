// components/glow.tsx
import { cn } from "@/lib/utils"

export function Glow({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute bg-[radial-gradient(ellipse_at_75%_45%,color-mix(in_srgb,var(--color-primary)_30%,transparent),transparent_70%)] blur-2xl",
        className
      )}
    />
  )
}
