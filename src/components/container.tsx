export default function Container({
  id,
  children,
  className,
}: Readonly<{
  id?: string
  children: React.ReactNode
  className?: string
}>) {
  return (
    <section id={id} className="relative mx-auto">
      <div className={`p-6 max-w-7xl ${className || ""}`}>{children}</div>
    </section>
  )
}
