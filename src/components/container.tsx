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
    <section id={id} className="relative mx-auto scroll-mt-14">
      <div className={`max-w-7xl p-6 ${className || ""}`}>{children}</div>
    </section>
  )
}

export function SectionContainer({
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
      className="relative mx-auto flex min-h-svh items-center justify-center px-6 py-16"
    >
      <div
        className={`flex basis-7xl grow-0 flex-col gap-16 p-6 lg:gap-32 ${className || ""}`}
      >
        {children}
      </div>
    </section>
  )
}
