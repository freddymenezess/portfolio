import Header from "@/components/layout/header"
import { Banner } from "@/components/banner"

export default function Hero({ id } : { id: string }) {
  return (
    <section id={id} className="flex min-h-svh flex-col bg-background">
      <Header />
      <Banner className="flex-1" />
    </section>
  )
}
