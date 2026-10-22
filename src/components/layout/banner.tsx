import { Container } from "@/components/container"
import { BannerContent } from "@/components/banner-content"
import { ImageMotion } from "@/components/image-motion"
import { Glow } from "@/components/glow"
import { cn } from "@/lib/utils"

export default function Banner({
  id,
  className,
}: {
  id: string
  className?: string
}) {

  return (
    <section
      id={id}
      className="relative isolate min-h-[calc(100svh-3.5rem)] scroll-mt-14 overflow-x-clip xl:h-[calc(100svh-3.5rem)]"
    >
      <Glow className="inset-y-0 right-0 -z-10 hidden w-[55%] xl:block" />
      <Container
        className={cn(
          "mx-auto flex max-w-350 flex-1 flex-col items-center justify-start gap-4 overflow-hidden p-0 xl:h-[calc(100svh-3.5rem)] xl:flex-row xl:items-stretch xl:justify-between",
          className
        )}
      >
        <BannerContent />
        {/* Imagem alinhada ao fundo */}
        <div className="flex flex-1 flex-col max-xl:w-full">
          <ImageMotion />
        </div>
      </Container>
    </section>
  )
}
