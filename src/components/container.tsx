import { cn } from "@/lib/utils"

export function Container({
  id,
  children,
  className,
}: Readonly<{
  id?: string
  children: React.ReactNode
  className?: string
}>) {
  return (
    <section
      id={id}
      className="min-h-[calc(100svh-3.5rem)] relative flex scroll-mt-14"
    >
      <div className={cn("p-6", className)}>{children}</div>
    </section>
  )
}

type SectionVariant = "primary" | "secondary"

interface SectionContainerProps {
  id?: string
  children: React.ReactNode
  className?: string
  section?: SectionVariant
}

export function SectionContainer({
  id,
  children,
  className = "",
  section = "primary",
}: Readonly<SectionContainerProps>) {
  const isSecondary = section === "secondary"

  return (
    <section
      id={id}
      className={`relative mx-auto flex ditems-center justify-center px-6 py-16 ${
        isSecondary ? "isolate overflow-hidden bg-section-background" : ""
      }`}
    >
      
      {isSecondary && (
        <>
          {/* Transição superior */}
          {/* <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-0 h-32 bg-linear-to-b from-background via-section-background to-transparent"
          /> */}

          {/* Brilho subtil no fundo */}
          {/* <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-40 bg-linear-to-t from-primary/4 to-transparent"
          /> */}

          {/* Transição inferior */}
          {/* <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-32 bg-linear-to-t from-background via-background/10 to-transparent"
          /> */}
        </>
      )}

      <div
        className={cn(
          "relative z-10 flex grow-0 basis-7xl flex-col gap-16 lg:gap-32",
          className
        )}
      >
        {children}
      </div>
    </section>
  )
}
