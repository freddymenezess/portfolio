import Image from "next/image"

interface ProjectThumbnailProps {
  title: string
  image?: string
}

export function ProjectThumbnail({ title, image }: ProjectThumbnailProps) {
  if (!image) return null

  return (
    <div className="relative flex h-36 shrink-0 items-center justify-center overflow-hidden bg-muted/50 sm:h-40">
      <Image
        src={image}
        alt={title}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover transition-transform duration-500 group-hover/card:scale-105"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(-55deg,transparent,transparent_18px,var(--border)_18px,var(--border)_19px)] opacity-40"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-br from-primary/8 via-transparent to-transparent"
      />

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-0.5 w-0 bg-primary transition-[width] duration-500 ease-out group-hover/card:w-full"
      />
    </div>
  )
}
